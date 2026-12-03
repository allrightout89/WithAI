-- WithAi 관리자 전체 회원 활동 조회
-- 회원 포털이 실제로 저장하는 기존 members / meal_logs / training_sessions / weight_logs를
-- 관리자 계정에서 한 번에 읽기 위한 추가 전용 RPC입니다.
-- 기존 테이블, 로그인 함수, 저장 데이터는 변경하거나 삭제하지 않습니다.

create or replace function public.withai_admin_get_all_member_activity()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_members jsonb;
  v_meals jsonb;
  v_training jsonb;
  v_weights jsonb;
  v_member_exercises jsonb;
  v_app_measurements jsonb;
begin
  if auth.uid() is null or public.current_app_role() <> 'admin' then
    return jsonb_build_object('ok', false, 'message', '관리자만 전체 회원 기록을 조회할 수 있습니다.');
  end if;

  select coalesce(jsonb_agg(to_jsonb(m)), '[]'::jsonb)
    into v_members
  from public.members m;

  select coalesce(jsonb_agg(to_jsonb(x)), '[]'::jsonb)
    into v_meals
  from public.meal_logs x
  where x.member_id::text in (select value->>'id' from jsonb_array_elements(v_members));

  select coalesce(jsonb_agg(to_jsonb(x)), '[]'::jsonb)
    into v_training
  from public.training_sessions x
  where x.member_id::text in (select value->>'id' from jsonb_array_elements(v_members));

  select coalesce(jsonb_agg(to_jsonb(x)), '[]'::jsonb)
    into v_weights
  from public.weight_logs x
  where x.member_id::text in (select value->>'id' from jsonb_array_elements(v_members));

  -- 회원 포털에서 별도 저장하는 세트별 운동 기록과 신체 측정도 포함합니다.
  select coalesce(jsonb_agg(to_jsonb(x)), '[]'::jsonb)
    into v_member_exercises
  from public.withai_member_exercise_entries x
  where x.app_member_id in (select value->>'id' from jsonb_array_elements(v_members));

  select coalesce(jsonb_agg(to_jsonb(x)), '[]'::jsonb)
    into v_app_measurements
  from public.withai_app_body_measurements x
  where x.app_member_id in (select value->>'id' from jsonb_array_elements(v_members));

  return jsonb_build_object(
    'ok', true,
    'members', v_members,
    'meals', v_meals,
    'training_sessions', v_training,
    'weight_logs', v_weights,
    'member_exercises', v_member_exercises,
    'app_measurements', v_app_measurements
  );
end;
$$;

revoke all on function public.withai_admin_get_all_member_activity() from public;
revoke all on function public.withai_admin_get_all_member_activity() from anon;
grant execute on function public.withai_admin_get_all_member_activity() to authenticated;
