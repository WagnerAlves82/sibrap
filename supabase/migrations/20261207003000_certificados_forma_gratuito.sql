-- Cursos com certificado_gratuito gravam forma = 'gratuito', mas a constraint só aceitava
-- 'gratuito_cadunico' e 'pago' — a emissão falhava (ex.: Programa 5S na Indústria).
alter table certificados drop constraint certificados_forma_check;
alter table certificados add constraint certificados_forma_check
  check (forma = any (array['gratuito_cadunico', 'pago', 'gratuito']));
