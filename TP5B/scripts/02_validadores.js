//--------Validador profesional----------
db.createCollection("profesional", {
validator: {
$and:[
{$jsonSchema: {
bsonType: "object",
required: [ "nro_doc", "nombre", "apellido", "legajo","fecha_vencimiento_matricula", "tipo_profesional"],
properties: {
tipo_doc: { bsonType: "string", enum: ["DNI", "pasaporte", "CUIL", "LC", "LE"]},
nro_doc: { bsonType: "string", maxLength: 8},
sexo:{bsonType: "string",enum: ["F", "M", "X"]},
nombre: {bsonType: "string",maxLength: 30},
apellido: {bsonType: "string",maxLength: 30},
legajo: {bsonType: "string",maxLength: 20},
fecha_nacimiento: {bsonType: "date"},
matricula: {bsonType: "string",maxLength: 20},
fecha_vencimiento_matricula: {bsonType: "date"},
telefono: {bsonType: "string",maxLength: 20},

direccion: {
bsonType: "object", required: [ "calle", "numero" ], properties: { calle: { bsonType: "string", maxLength: 30}, numero: { bsonType: "string",maxLength: 10}}
},

tipo_profesional: {
bsonType: "string", enum: ["medico", "enfermero", "psicologo", "kinesiologo", "nutricionista"]
},

especialidades: {
bsonType: "array",items: { bsonType: "string", enum: ["clinica medica", "pediatria", "traumatologia", "endocrinologia", "oftalmologia", "urologia", "gastroenterologia", "oncologia", "reumatologia", "nefrologia", "ginecologia", "cardiologia"]}
},

turnos: {
bsonType: "array",items: { bsonType: "object", required: [ "hora_Inicio", "hora_Fin"],properties: { 
hora_Inicio: { bsonType: "date"}, 
hora_Fin: { bsonType: "date"}}}
},

zonas: {
bsonType: "array", items: { bsonType: "string", enum: ["centro", "norte", "sur", "este", "oeste"]}
},

kits_recibidos: {
bsonType: "array",items: { bsonType: "object", required: [ "id_kit", "fecha" ],
	properties: { 
id_kit: { bsonType: "number"}, 
fecha: { bsonType: "date"}}}
}},
  oneOf: [
    {
      properties: { tipo_profesional: { enum: ["medico"] } },
      not: { required: ["kits_recibidos"] }
    },
    {
      properties: { tipo_profesional: { enum: ["enfermero"] } },
      not: { required: ["especialidades"] }
    }, 
    {
     properties: { tipo_profesional: { enum: ["psicologo", "kinesiologo", "nutricionista"]}}, 
     not: { anyOf: [{ required: ["especialidades"]}, { required: ["kits_recibidos"] }] } 
    }]
}},
{$expr:{$gt:["$fecha_vencimiento_matricula", "$$NOW"]}},
{$expr: {
          $allElementsTrue: [{
              $map: {
                input: { $ifNull: ["$turnos", []] }, as: "t",
                in: {
                  $and: [
                    {$eq: [
                        { $dateToString: { date: "$hora_Inicio", format: "%Y-%m-%d", timezone: "America/Argentina/Buenos_Aires" } },
                        { $dateToString: { date: "$hora_Fin", format: "%Y-%m-%d", timezone: "America/Argentina/Buenos_Aires" } }
                      ]},
                    { $lt: ["$$t.hora_Inicio", "$$t.hora_Fin"] }
                  ]}}}]
        }}
]},
validationAction: "error"
})

//--------Validador paciente----------
db.createCollection("paciente", {
validator: {
$jsonSchema: {
bsonType: "object",
required: [ "nro_doc","tipo_doc","sexo", "nombre", "apellido"],
properties: {
tipo_doc: { bsonType: "string", enum: ["DNI", "pasaporte", "CUIL", "LC", "LE"]},
nro_doc: { bsonType: "string", maxLength: 8},

sexo:{bsonType: "string",enum: ["F", "M", "X"]},

nombre: {bsonType: "string",maxLength: 30},

apellido: {bsonType: "string",maxLength: 30},

fecha_nacimiento: {bsonType: "date"},

nro_afiliado: {bsonType: "number"},

fecha_afiliado: {bsonType: "date"},

telefono: {bsonType: "string",maxLength: 20},

localidad: {bsonType: "string",enum: ["Neuquén", "General Roca", "Cipolletti", "Allen", "Bariloche"]},

historia_clinica: {bsonType: "objectId"},

direccion: {
bsonType: "object", required: [ "calle", "numero" ], properties: { calle: { bsonType: "string", maxLength: 30}, numero: { bsonType: "string",maxLength: 10}}
},

contactos_emergencia: { bsonType: "array",items: {
bsonType: "object", required: [ "nro_telefono", "nombre", "apellido", "parentesco" ], properties: { 
nro_telefono: {bsonType: "string",maxLength: 20}, 
nombre: {bsonType: "string",maxLength: 30},
apellido: {bsonType: "string",maxLength: 30},
parentesco: {bsonType: "string",enum: ["tutor/ra", "hijo/a", "padre", "madre", "nieto/a", "sobrino/a", "tio/a", "esposo/a", "hermano/a"]}
}}},

obra_social: {
bsonType: "object", required: [ "id_obra_social", "nombre", "estado"], properties: { 
id_obra_social: {bsonType: "number"}, 
nombre: {bsonType: "string",maxLength: 30},
plan: {bsonType: "string",maxLength: 30},
cobertura: {bsonType: "string",maxLength: 80},
tipo: {bsonType: "string",enum: ["otra", "sindical", "estatal", "estatal/provincial", "personal de direccion", "prepaga"]},
estado: {bsonType: "string", enum: ["activa", "inactiva"]}
}}
}}},
validationAction: "error"
})


//--------Validador historia clinica----------
db.createCollection("historia_clinica", {
validator: {
$jsonSchema: {
bsonType: "object",
required: ["tipo_doc","nro_doc","sexo"],
properties: {
tipo_doc: { bsonType: "string", enum: ["DNI", "pasaporte", "CUIL", "LC", "LE"]},

nro_doc: { bsonType: "string", maxLength: 8},

sexo:{bsonType: "string",enum: ["F", "M", "X"]},

vacunas: { bsonType: "array",items: { bsonType: "string",maxLength: 50}},

alergias: { bsonType: "array",items: { bsonType: "string",maxLength: 50}},

antecedentesMedicos: { bsonType: "array",items: { bsonType: "string",maxLength: 150}}
}}},
validationAction: "error"
})

//--------Validador farmacia----------
db.createCollection("farmacia", {
validator: {
$jsonSchema: {
bsonType: "object",
properties: {
direccion: { bsonType: "string", maxLength: 50},

telefono: { bsonType: "string", maxLength: 20},

medicamentos: { bsonType: "array",items: { bsonType: "object", required: [ "nombre", "stock" ],
	properties: { 
nombre: { bsonType: "string", maxLength: 100}, 
tipo: { bsonType: "string", enum: ["analgesico","antibiotico","antiacido","ansiolitico","antiinflamatorio","antihipertensivo","antidiabetico","anticoagulante"]},
stock: { bsonType: "number", minimum:1}}}},

kits: { bsonType: "array",items: { bsonType: "object", required: [ "id_kit", "stock" ],
	properties: { 
id_kit: { bsonType: "number"}, 
tipo: { bsonType: "string", enum: ["curacion","atencion","diagnostico","medicacion","emergencia"]},
stock: { bsonType: "number", minimum:1}
}}}
}}},
validationAction: "error"
})

//--------Validador visita----------
db.createCollection("visita", {
validator: {
$and:[
{$jsonSchema: {
bsonType: "object",
required: ["tipo_doc","nro_doc","sexo","legajo", "estado", "hora_Inicio" ],
properties: {
tipo_doc: { bsonType: "string", enum: ["DNI", "pasaporte", "CUIL", "LC", "LE"]},

nro_doc: { bsonType: "string", maxLength: 8},

sexo:{bsonType: "string",enum: ["F", "M", "X"]},

legajo: {bsonType: "string",maxLength: 20},

hora_Inicio: { bsonType: "date"}, 

hora_Fin: { bsonType: "date"},

estado: { bsonType: "string", enum: ["programada","fallada","realizada","pendiente de reasignacion","cancelada"]}
}}},
{$expr: {
	$or: [
	{$ne: [{ $type: "$hora_Fin" }, "date"]},
  	{$and: [
                    {$eq: [
                        { $dateToString: { date: "$hora_Inicio", format: "%Y-%m-%d", timezone: "America/Argentina/Buenos_Aires" } },
                        { $dateToString: { date: "$hora_Fin", format: "%Y-%m-%d", timezone: "America/Argentina/Buenos_Aires" } }
                      ]},
                    { $lt: ["$hora_Inicio", "$hora_Fin"] }
                  ]}]}}
	]},
validationAction: "error"
})

//--------Validador evolucion----------
db.createCollection("evolucion", {
validator: {
$jsonSchema: {
bsonType: "object",
required: ["id_historia_clinica", "nro_evolucion"],
properties: {
id_historia_clinica: { bsonType: "objectId"},
nro_evolucion: { bsonType: "number"},
estado_paciente: { bsonType: "string", maxLength: 20}, 
diagnostico: { bsonType: "string", maxLength: 100},
legajo: {bsonType: "string",maxLength: 20},
medico: {bsonType: "string",maxLength: 20},
id_visita: { bsonType: "objectId"},
indicaciones: {
  bsonType: "array",
  items: { bsonType: "object", required: ["id_indicacion"],
  properties: { 
  	id_indicacion: { bsonType: "number"},
  	dosis: { bsonType: "string", maxLength: 50}, 
  	via: { bsonType: "string", maxLength: 50},
  	fecha: {bsonType: "date"},
  	enfermero: { bsonType: "string", maxLength: 20},
  	medicamentos: { bsonType: "array",items: {bsonType: "string",maxLength: 100}
}}}},
lesiones: { bsonType: "array",items: { bsonType: "object", required: ["id_lesion"], 
properties:{ 
id_lesion: {bsonType: "number"},
area: {bsonType: "string",maxLength: 100},
tamanio: {bsonType: "string",maxLength: 30},
grado: {bsonType: "string",maxLength: 20},
tipo: { bsonType: "string", enum: ["abrasion","cortante","punzante","laceracion","quemadura","contusion","esguince","fractura","luxacion","ulcera"]},
detalle_curacion: {bsonType: "string",maxLength: 100},
id_kit: {bsonType: "array",items: {bsonType: "number"}
}}}}},
anyOf: [
  {required: ["diagnostico", "medico"]},
  {not: {
      anyOf: [
        { required: ["diagnostico"] },
        { required: ["medico"] }
      ]}}]
}},
validationAction: "error"
})
