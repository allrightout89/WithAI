-- WithAi: trainer access to assigned members' profile, diet, personal exercise and body records.
-- Additive read-only RPC. Does not change existing login, snapshot data, or member records.
-- Access is checked on the server for every request.

create or replace function public.withai_staff_get_member_records(p_app_member_id text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_data jsonb;
  v_member jsonb;
  v_meals jsonb;
  v_exercises jsonb;
  v_measurements jsonb;
  v_sessions jsonb;
begin
  if auth.uid() is null then
    return jsonb_build_object('ok', false, 'message', '로그인이 필요합니다.');
  end if;

  if p_app_member_id is null or length(trim(p_app_member_id)) = 0 then
    return jsonb_build_object('ok', false, 'message', '회원 정보가 올바르지 않습니다.');
  end if;

  if public.current_app_role() not in ('admin', 'trainer') then
    return jsonb_build_object('ok', false, 'message', '관리자 또는 트레이너만 조회할 수 있습니다.');
  end if;

  if public.current_app_role() = 'trainer'
     and not exists (
       select 1
       from public.withai_app_member_assignments a
       where a.app_member_id = p_app_member_id
         and a.trainer_user_id = auth.uid()
     ) then
    return jsonb_build_object('ok', false, 'message', '담당 배정된 회원의 기록만 조회할 수 있습니다.');
  end if;

  -- The app's legacy member-entered records are stored in the admin-owned snapshot.
  -- Trainers never receive the complete snapshot; only the assigned member's rows are returned.
  select s.data
    into v_data
  from public.withai_app_snapshots s
  join public.profiles p on p.id = s.owner_user_id
  where p.role = 'admin'
  order by s.updated_at desc nulls last
  limit 1;

  if v_data is null then
    return jsonb_build_object('ok', false, 'message', '회원 기록을 보관한 클라우드 데이터가 없습니다.');
  end if;

  select e
    into v_member
  from jsonb_array_elements(
    case when jsonb_typeof(v_data->'members') = 'array'
      then v_data->'members' else '[]'::jsonb end
  ) e
  where e->>'id' = p_app_member_id
  limit 1;

  if v_member is null then
    return jsonb_build_object('ok', false, 'message', '해당 회원의 저장된 기본 정보를 찾을 수 없습니다.');
  end if;

  select coalesce(jsonb_agg(e order by e->>'date' desc), '[]'::jsonb)
    into v_meals
  from jsonb_array_elements(
    case when jsonb_typeof(v_data->'meals') = 'array'
      then v_data->'meals' else '[]'::jsonb end
  ) e
  where e->>'memberId' = p_app_member_id;

  select coalesce(jsonb_agg(x order by x->>'date' desc), '[]'::jsonb)
    into v_exercises
  from (
    select e as x
    from jsonb_array_elements(
      case when jsonb_typeof(v_data->'memberExercises') = 'array'
        then v_data->'memberExercises' else '[]'::jsonb end
    ) e
    where e->>'memberId' = p_app_member_id
    union all
    select jsonb_build_object('id', e.id, 'memberId', e.app_member_id, '_cloudEntry', true)
           || coalesce(e.entry, '{}'::jsonb) as x
    from public.withai_member_exercise_entries e
    where e.app_member_id = p_app_member_id
  ) exercise_rows;

  select coalesce(jsonb_agg(x order by x->>'date' desc), '[]'::jsonb)
    into v_measurements
  from (
    select e as x
    from jsonb_array_elements(
      case when jsonb_typeof(v_data->'measurements') = 'array'
        then v_data->'measurements' else '[]'::jsonb end
    ) e
    where e->>'memberId' = p_app_member_id
    union all
    select jsonb_build_object(
      'id', m.id,
      'memberId', m.app_member_id,
      'date', m.measured_on,
      'weight', m.weight_kg,
      'bodyFat', m.body_fat_percent,
      'muscle', m.muscle_kg,
      'waist', m.waist_cm,
      '_cloudEntry', true
    ) as x
    from public.withai_app_body_measurements m
    where m.app_member_id = p_app_member_id
  ) measurement_rows;

  select coalesce(jsonb_agg(e order by e->>'date' desc), '[]'::jsonb)
    into v_sessions
  from jsonb_array_elements(
    case when jsonb_typeof(v_data->'sessions') = 'array'
      then v_data->'sessions' else '[]'::jsonb end
  ) e
  where e->>'memberId' = p_app_member_id;

  return jsonb_build_object(
    'ok', true,
    'member', v_member,
    'meals', v_meals,
    'memberExercises', v_exercises,
    'measurements', v_measurements,
    'sessions', v_sessions
  );
end;
$$;

revoke all on function public.withai_staff_get_member_records(text) from public;
revoke all on function public.withai_staff_get_member_records(text) from anon;
grant execute on function public.withai_staff_get_member_records(text) to authenticated;
