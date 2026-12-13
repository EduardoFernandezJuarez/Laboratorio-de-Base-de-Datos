-- =====================================================================
-- TP6 - Carga de datos de ejemplo (caso de uso reducido)


USE homecare_tp6;

-- ---------------------------------------------------------------------
-- ZONA (10) / COORDENADA (10)
-- ---------------------------------------------------------------------
INSERT INTO zona (id_zona, nombre) VALUES
 (1,'centro'), (2,'norte'), (3,'sur'), (4,'este'), (5,'oeste'),
 (6,'Confluencia'), (7,'Bardas Soleadas'), (8,'Valentina Norte'),
 (9,'Valentina Sur'), (10,'Los Hornos');

INSERT INTO coordenada (id_coordenada, id_zona) VALUES
 (1,1),(2,2),(3,3),(4,4),(5,5),(6,6),(7,7),(8,8),(9,9),(10,10);

-- ---------------------------------------------------------------------
-- PROFESIONAL (10)
-- ---------------------------------------------------------------------
INSERT INTO profesional
 (legajo, tipo_doc, nro_doc, sexo, nombre, apellido, fecha_nacimiento,
  matricula, fecha_vencimiento_matricula, direccion_calle, direccion_nro,
  telefono, tipo_profesional)
VALUES
 ('LEG001','DNI','30111111','M','Mariano','Perez','1985-03-14','MP12345','2027-12-31','Av. Argentina','450','2994001111','medico'),
 ('LEG002','DNI','30222222','F','Sofia','Gomez','1990-07-02','MP54321','2027-06-30','San Martin','120','2994002222','medico'),
 ('LEG003','DNI','30333333','F','Laura','Diaz','1992-11-20',NULL,NULL,'Roca','80','2994003333','enfermero'),
 ('LEG004','DNI','30444444','M','Diego','Suarez','1988-01-09',NULL,NULL,'Mitre','250','2994004444','psicologo'),
 ('LEG005','DNI','30555555','F','Valeria','Paz','1991-04-22',NULL,NULL,'Alberdi','60','2994005555','enfermero'),
 ('LEG006','DNI','30666666','M','Pablo','Ruiz','1987-08-30','MN2211','2028-02-28','Independencia','210','2994006666','nutricionista'),
 ('LEG007','DNI','30777777','F','Carla','Nunez','1993-10-05',NULL,NULL,'Sarmiento','15','2994007777','kinesiologo'),
 ('LEG008','DNI','30888888','M','Ricardo','Molina','1982-06-17','MP99887','2027-09-30','Rivadavia','330','2994008888','medico'),
 ('LEG009','DNI','30999999','F','Antonella','Vega','1994-02-11',NULL,NULL,'Chacabuco','95','2994009999','enfermero'),
 ('LEG010','DNI','31000000','M','Julian','Castro','1986-12-03',NULL,NULL,'Olascoaga','40','2994010000','psicologo');

INSERT INTO atiende_en (id_zona, legajo) VALUES
 (1,'LEG001'), (1,'LEG002'), (2,'LEG003'), (3,'LEG004'),
 (2,'LEG005'), (6,'LEG006'), (3,'LEG007'), (2,'LEG008'),
 (4,'LEG009'), (5,'LEG010');

-- TURNO (14, repartidos entre los 10 profesionales; algunos con 2)
INSERT INTO turno (legajo, id_turno, hora_inicio, hora_fin, fecha) VALUES
 ('LEG001',1,'09:00:00','13:00:00','2026-12-01'),
 ('LEG001',2,'14:00:00','17:00:00','2026-12-03'),
 ('LEG002',1,'10:00:00','14:00:00','2026-12-01'),
 ('LEG003',1,'08:00:00','12:00:00','2026-12-01'),
 ('LEG003',2,'08:00:00','12:00:00','2026-12-02'),
 ('LEG004',1,'14:00:00','18:00:00','2026-12-01'),
 ('LEG005',1,'08:00:00','12:00:00','2026-12-01'),
 ('LEG005',2,'13:00:00','16:00:00','2026-12-02'),
 ('LEG006',1,'13:00:00','17:00:00','2026-12-01'),
 ('LEG007',1,'09:00:00','13:00:00','2026-12-01'),
 ('LEG008',1,'10:00:00','14:00:00','2026-12-01'),
 ('LEG008',2,'10:00:00','14:00:00','2026-12-02'),
 ('LEG009',1,'09:00:00','13:00:00','2026-12-01'),
 ('LEG010',1,'15:00:00','18:00:00','2026-12-01');

-- ---------------------------------------------------------------------
-- PACIENTE (10)
-- ---------------------------------------------------------------------
INSERT INTO paciente
 (tipo_doc, nro_doc, sexo, nombre, apellido, fecha_nacimiento,
  direccion_calle, direccion_nro, nro_afiliado, fecha_afiliado,
  localidad, telefono)
VALUES
 ('DNI','30111222','F','Maria','Lopez','1975-05-10','Colon','145','AF-001','2020-01-15','Neuquen','2994101010'),
 ('DNI','28555666','M','Jorge','Martinez','1960-09-23','Belgrano','300','AF-002','2019-03-01','General Roca','2994202020'),
 ('DNI','40222333','F','Sofia','Torres','1998-12-01','Alsina','55','AF-003','2022-07-10','Cipolletti','2994303030'),
 ('DNI','35444555','M','Diego','Fernandez','1980-02-18','Mitre','250','AF-004','2018-11-05','Allen','2994404040'),
 ('DNI','41666777','X','Alex','Romero','1995-03-09','9 de Julio','77','AF-005','2021-05-20','Neuquen','2994505050'),
 ('DNI','32888999','F','Valentina','Ruiz','1979-07-14','Entre Rios','18','AF-006','2017-09-12','Cipolletti','2994606060'),
 ('DNI','28111000','M','Hector','Gimenez','1965-01-28','Pellegrini','402','AF-007','2019-12-01','General Roca','2994707070'),
 ('DNI','39222444','F','Carolina','Benitez','1999-09-19','Moreno','33','AF-008','2023-02-14','Allen','2994808080'),
 ('DNI','33555111','M','Franco','Medina','1983-06-25','Rivadavia','210','AF-009','2016-04-18','Neuquen','2994909090'),
 ('DNI','34777222','F','Rocio','Alvarez','1991-11-02','Tucuman','88','AF-010','2021-08-30','Cipolletti','2994111222');

-- ---------------------------------------------------------------------
-- OBRA SOCIAL (10)
-- ---------------------------------------------------------------------
INSERT INTO obra_social (id_obra_social, tipo, plan, cobertura, estado, nombre) VALUES
 (1,'sindical','basico','Cobertura ambulatoria e internacion','activa','OSDE'),
 (2,'estatal','plan unico','Cobertura total afiliados provinciales','activa','ISSN'),
 (3,'particular','premium','Cobertura total sin coseguros','activa','Swiss Medical'),
 (4,'estatal','plan jubilados','Cobertura para jubilados y pensionados','activa','PAMI'),
 (5,'sindical','plan superior','Cobertura ambulatoria con cartilla amplia','activa','Galeno'),
 (6,'sindical','plan integral','Cobertura integral con internacion','activa','Medife'),
 (7,'sindical','plan clasico','Cobertura basica con coseguros','activa','Sancor Salud'),
 (8,'sindical','plan basico','Cobertura ambulatoria limitada','inactiva','Jerarquicos Salud'),
 (9,'particular','plan premium','Cobertura total con reintegros','activa','Avalian'),
 (10,'sindical','plan estandar','Cobertura ambulatoria estandar','activa','Accord Salud');

INSERT INTO posee (tipo_doc, nro_doc, sexo, id_obra_social) VALUES
 ('DNI','30111222','F',1),
 ('DNI','28555666','M',2),
 ('DNI','40222333','F',1),
 ('DNI','35444555','M',2),
 ('DNI','41666777','X',3),
 ('DNI','32888999','F',4),
 ('DNI','28111000','M',5),
 ('DNI','39222444','F',6),
 ('DNI','33555111','M',7),
 ('DNI','34777222','F',9);

-- CONTACTO DE EMERGENCIA (12: 10 pacientes, 2 con un segundo contacto)
INSERT INTO contacto_emergencia (tipo_doc, nro_doc, sexo, nro_telefono, nombre, apellido, parentesco) VALUES
 ('DNI','30111222','F','2994111111','Carla','Lopez','hija'),
 ('DNI','28555666','M','2994222222','Ana','Martinez','esposa'),
 ('DNI','40222333','F','2994333333','Pedro','Torres','padre'),
 ('DNI','35444555','M','2994444444','Lucia','Fernandez','hermana'),
 ('DNI','41666777','X','2994555555','Noa','Romero','pareja'),
 ('DNI','32888999','F','2994666666','Marcos','Ruiz','hijo'),
 ('DNI','28111000','M','2994777777','Elena','Gimenez','esposa'),
 ('DNI','39222444','F','2994888888','Luis','Benitez','padre'),
 ('DNI','33555111','M','2994999999','Paula','Medina','esposa'),
 ('DNI','34777222','F','2994112233','Diego','Alvarez','hermano'),
 ('DNI','30111222','F','2994998877','Juan','Lopez','hijo'),
 ('DNI','28111000','M','2994887766','Sofia','Gimenez','hija');

-- ---------------------------------------------------------------------
-- HISTORIA CLINICA (1 por paciente, 10) + datos clínicos
-- ---------------------------------------------------------------------
INSERT INTO historia_clinica (id_historia_clinica, tipo_doc, nro_doc, sexo) VALUES
 (1,'DNI','30111222','F'),
 (2,'DNI','28555666','M'),
 (3,'DNI','40222333','F'),
 (4,'DNI','35444555','M'),
 (5,'DNI','41666777','X'),
 (6,'DNI','32888999','F'),
 (7,'DNI','28111000','M'),
 (8,'DNI','39222444','F'),
 (9,'DNI','33555111','M'),
 (10,'DNI','34777222','F');

INSERT INTO alergias (id_historia_clinica, alergia) VALUES
 (1,'penicilina'), (3,'aspirina'), (6,'mariscos'), (7,'ibuprofeno'), (9,'polen');

INSERT INTO vacunas (id_historia_clinica, vacuna) VALUES
 (1,'Antigripal 2026'), (2,'COVID-19 refuerzo'), (3,'Antitetanica'),
 (4,'Antigripal 2026'), (5,'COVID-19 refuerzo'), (6,'Antitetanica'),
 (7,'Antigripal 2026'), (8,'Hepatitis B'), (9,'Antigripal 2026'),
 (10,'COVID-19 refuerzo');

INSERT INTO antecedentes_medicos (id_historia_clinica, descripcion_antecedente) VALUES
 (1,'Hipertension arterial controlada'),
 (2,'Diabetes tipo 2'),
 (3,'Cirugia de rodilla en 2019'),
 (4,'Fractura de cadera en 2020'),
 (5,'Asma infantil'),
 (6,'EPOC'),
 (7,'Marcapasos colocado en 2015'),
 (9,'Cirugia de vesicula en 2021');

-- ---------------------------------------------------------------------
-- VISITA (15)
-- ---------------------------------------------------------------------
INSERT INTO visita (id_visita, fecha, hora_inicio, hora_fin, estado, legajo, tipo_doc, nro_doc, sexo) VALUES
 (1,'2026-11-05','13:00:00','13:30:00','realizada','LEG001','DNI','40222333','F'),
 (2,'2026-11-10','09:00:00','09:30:00','realizada','LEG003','DNI','30111222','F'),
 (3,'2026-11-10','10:00:00','10:30:00','realizada','LEG003','DNI','28555666','M'),
 (4,'2026-11-12','14:00:00','14:30:00','realizada','LEG002','DNI','35444555','M'),
 (5,'2026-11-14','09:30:00','10:00:00','cancelada','LEG003','DNI','30111222','F'),
 (6,'2026-11-18','11:00:00','11:30:00','realizada','LEG001','DNI','28555666','M'),
 (7,'2026-11-20','15:00:00','15:30:00','realizada','LEG004','DNI','40222333','F'),
 (8,'2026-11-22','09:00:00','09:30:00','fallada','LEG003','DNI','35444555','M'),
 (9,'2026-12-01','10:00:00','10:30:00','programada','LEG002','DNI','30111222','F'),
 (10,'2026-12-02','16:00:00','16:30:00','programada','LEG004','DNI','28555666','M'),
 (11,'2026-11-25','10:00:00','10:30:00','realizada','LEG003','DNI','35444555','M'),
 (12,'2026-11-26','08:30:00','09:00:00','realizada','LEG005','DNI','41666777','X'),
 (13,'2026-11-27','13:30:00','14:00:00','realizada','LEG006','DNI','32888999','F'),
 (14,'2026-11-28','09:30:00','10:00:00','realizada','LEG007','DNI','28111000','M'),
 (15,'2026-12-03','10:30:00','11:00:00','programada','LEG008','DNI','39222444','F');

-- ---------------------------------------------------------------------
-- EVOLUCION (14) - por historia clínica, con estado y una descripción
-- 
-- ---------------------------------------------------------------------
INSERT INTO evolucion (id_historia_clinica, nro_evolucion, estado_paciente, descripcion) VALUES
 (3,1,'Cierre de herida completo','Herida superficial cicatrizada sin complicaciones'),
 (1,1,'Estable','Control de rutina, sin novedades'),
 (2,1,'Estable','Primer control de la obra social, paciente estable'),
 (4,1,'Mejorando','Contusion leve en miembro inferior, en mejoria'),
 (2,2,'Estable','Continua con el tratamiento habitual'),
 (3,2,'En seguimiento','Cuadro de ansiedad leve, en seguimiento por psicologia'),
 (4,2,'Sin cambios','Se mantiene el mismo cuadro que la evolucion anterior'),
 (1,2,'Pendiente de control','Queda pendiente un proximo control'),
 (5,1,'Estable','Primera visita de enfermeria, sin complicaciones'),
 (6,1,'Mejorando','Control nutricional, buena adherencia al plan'),
 (7,1,'Estable','Sesion de kinesiologia, buena movilidad recuperada'),
 (8,1,'Pendiente de control','Paciente sin antecedentes relevantes, a la espera de la primera consulta'),
 (9,1,'Estable','Primer control general, sin hallazgos de relevancia'),
 (10,1,'En seguimiento','Comienza plan de seguimiento psicologico');
