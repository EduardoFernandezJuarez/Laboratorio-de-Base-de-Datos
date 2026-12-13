SET GLOBAL tidb_enable_check_constraint =  ON; 

DROP DATABASE IF EXISTS homecare_tp6;
CREATE DATABASE homecare_tp6;
USE homecare_tp6;

CREATE TABLE zona (
    id_zona INT AUTO_INCREMENT PRIMARY KEY, 
    nombre VARCHAR(30) NOT NULL UNIQUE
);

CREATE TABLE coordenada (
    id_coordenada  INT AUTO_INCREMENT PRIMARY KEY,
    id_zona INT NOT NULL, 
    FOREIGN KEY (id_zona) REFERENCES zona(id_zona)
);

CREATE TABLE profesional (
    legajo VARCHAR(20) PRIMARY KEY,
    tipo_doc ENUM('DNI','pasaporte','CUIL','LC','LE') NOT NULL, 
    nro_doc VARCHAR(8) NOT NULL, 
    sexo ENUM('F','M','X') NOT NULL, 
    nombre VARCHAR(30) NOT NULL, 
    apellido VARCHAR(30) NOT NULL, 
    fecha_nacimiento DATE, 
    matricula VARCHAR(20),
    fecha_vencimiento_matricula DATE, 
    direccion_calle VARCHAR(30),
    direccion_nro VARCHAR(10),
    telefono VARCHAR(20),
    tipo_profesional ENUM('medico','enfermero','psicologo','kinesiologo', 'nutricionista') NOT NULL, 
    UNIQUE KEY uq_profesional_doc (tipo_doc, nro_doc, sexo)
);





CREATE TABLE atiende_en (
    id_zona     INT NOT NULL,
    legajo      VARCHAR(20) NOT NULL,
    PRIMARY KEY (id_zona, legajo),
    FOREIGN KEY (id_zona) REFERENCES zona(id_zona),
    FOREIGN KEY (legajo)  REFERENCES profesional(legajo)
);

CREATE TABLE turno (
    legajo      VARCHAR(20) NOT NULL,
    id_turno    INT NOT NULL,
    hora_inicio TIME NOT NULL,
    hora_fin    TIME NOT NULL,
    fecha       DATE NOT NULL,
    PRIMARY KEY (legajo, id_turno),
    FOREIGN KEY (legajo) REFERENCES profesional(legajo),
    CHECK (hora_inicio < hora_fin)
);

CREATE TABLE paciente (
    tipo_doc        ENUM('DNI','pasaporte','CUIL','LC','LE') NOT NULL,
    nro_doc         VARCHAR(8)  NOT NULL,
    sexo            ENUM('F','M','X') NOT NULL,
    nombre          VARCHAR(30) NOT NULL,
    apellido        VARCHAR(30) NOT NULL,
    fecha_nacimiento DATE,
    direccion_calle VARCHAR(30),
    direccion_nro   VARCHAR(10),
    nro_afiliado    VARCHAR(20),
    fecha_afiliado  DATE,
    localidad       VARCHAR(30),
    telefono        VARCHAR(20),
    PRIMARY KEY (tipo_doc, nro_doc, sexo)
);

CREATE TABLE obra_social (
    id_obra_social  INT AUTO_INCREMENT PRIMARY KEY,
    tipo            VARCHAR(30),
    plan            VARCHAR(30),
    cobertura       VARCHAR(80),
    estado          ENUM('activa','inactiva') NOT NULL DEFAULT 'activa',
    nombre          VARCHAR(30) NOT NULL
);

CREATE TABLE posee (
    tipo_doc        ENUM('DNI','pasaporte','CUIL','LC','LE') NOT NULL,
    nro_doc         VARCHAR(8)  NOT NULL,
    sexo            ENUM('F','M','X') NOT NULL,
    id_obra_social  INT NOT NULL,
    PRIMARY KEY (tipo_doc, nro_doc, sexo),
    FOREIGN KEY (tipo_doc, nro_doc, sexo) REFERENCES paciente(tipo_doc, nro_doc, sexo),
    FOREIGN KEY (id_obra_social) REFERENCES obra_social(id_obra_social)
);

CREATE TABLE contacto_emergencia (
    tipo_doc        ENUM('DNI','pasaporte','CUIL','LC','LE') NOT NULL,
    nro_doc         VARCHAR(8)  NOT NULL,
    sexo            ENUM('F','M','X') NOT NULL,
    nro_telefono    VARCHAR(20) NOT NULL,
    nombre          VARCHAR(30),
    apellido        VARCHAR(30),
    parentesco      VARCHAR(20),
    PRIMARY KEY (tipo_doc, nro_doc, sexo, nro_telefono),
    FOREIGN KEY (tipo_doc, nro_doc, sexo) REFERENCES paciente(tipo_doc, nro_doc, sexo)
);

CREATE TABLE historia_clinica (
    id_historia_clinica INT AUTO_INCREMENT PRIMARY KEY,
    tipo_doc            ENUM('DNI','pasaporte','CUIL','LC','LE') NOT NULL,
    nro_doc             VARCHAR(8)  NOT NULL,
    sexo                ENUM('F','M','X') NOT NULL,
    UNIQUE KEY uq_historia_paciente (tipo_doc, nro_doc, sexo),
    FOREIGN KEY (tipo_doc, nro_doc, sexo) REFERENCES paciente(tipo_doc, nro_doc, sexo)
);

CREATE TABLE alergias (
    id_historia_clinica INT NOT NULL,
    alergia             VARCHAR(50) NOT NULL,
    PRIMARY KEY (id_historia_clinica, alergia),
    FOREIGN KEY (id_historia_clinica) REFERENCES historia_clinica(id_historia_clinica)
);

CREATE TABLE vacunas (
    id_historia_clinica INT NOT NULL,
    vacuna              VARCHAR(50) NOT NULL,
    PRIMARY KEY (id_historia_clinica, vacuna),
    FOREIGN KEY (id_historia_clinica) REFERENCES historia_clinica(id_historia_clinica)
);

CREATE TABLE antecedentes_medicos (
    id_historia_clinica     INT NOT NULL,
    descripcion_antecedente VARCHAR(150) NOT NULL,
    PRIMARY KEY (id_historia_clinica, descripcion_antecedente),
    FOREIGN KEY (id_historia_clinica) REFERENCES historia_clinica(id_historia_clinica)
);
CREATE TABLE visita (
    id_visita   INT AUTO_INCREMENT PRIMARY KEY,
    fecha       DATE NOT NULL,
    hora_inicio TIME NOT NULL,
    hora_fin    TIME NOT NULL,
    estado      ENUM('programada','realizada','fallada','pendiente de reasignacion','cancelada') NOT NULL,
    legajo      VARCHAR(20) NOT NULL,
    tipo_doc    ENUM('DNI','pasaporte','CUIL','LC','LE') NOT NULL,
    nro_doc     VARCHAR(8)  NOT NULL,
    sexo        ENUM('F','M','X') NOT NULL,
    FOREIGN KEY (legajo) REFERENCES profesional(legajo),
    FOREIGN KEY (tipo_doc, nro_doc, sexo) REFERENCES paciente(tipo_doc, nro_doc, sexo),
    CHECK (hora_inicio < hora_fin)
);
CREATE TABLE evolucion (
    id_historia_clinica INT NOT NULL,
    nro_evolucion        INT NOT NULL,
    estado_paciente       VARCHAR(30),
    descripcion           VARCHAR(200),
    PRIMARY KEY (id_historia_clinica, nro_evolucion),
    FOREIGN KEY (id_historia_clinica) REFERENCES historia_clinica(id_historia_clinica)
);

