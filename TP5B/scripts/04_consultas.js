const limite = new Date();
limite.setFullYear(limite.getFullYear() - 1);

db.visita.find({
estado: "cancelada",
hora_Inicio: {$lte: limite}
    });

const fechaNac = new Date("2000-01-01");


db.profesional.find({
	tipo_profesional: "medico",
	fecha_nacimiento: {$lt: fechaNac},
	nombre: {$regex: /^M/i}
});

db.visita.find({},
{_id:1, estado:1, hora_Inicio:1});

db.visita.aggregate([ {$count: "visita"}]);

const inicioSemana = {
	$dateTrunc: {
		date: "$$NOW",
		unit: "week",
		startOfWeek: "monday"}
};

const finSemana ={
	$dateAdd: {
		startDate: inicioSemana,
		unit: "week",
		amount: 1}
};

db.visita.deleteOne({
$expr: {
$and: [
	{$gte: ["$hora_Inicio", inicioSemana]},
	{$lt: ["$hora_Inicio", finSemana]}
]},
estado: "pendiente de reasignacion"
});

db.visita.find({},
{_id:1, estado:1, hora_Inicio:1});

db.visita.aggregate([ {$count: "visita"}]);

db.paciente.updateOne({
	tipo_doc: "DNI",
	nro_doc: "35444555"
sexo: "M" },
	{$set: {
"dirección.calle": "Mitre"
"dirección.nro": "250"}});

db.paciente.find({
	tipo_doc: "DNI",
	nro_doc: "35444555",
sexo: "M"},
{nombre: 1, apellido: 1, sexo: 1, direccion: 1});

db.paciente.aggregate([{
	$lookup:{
		from: "historia_clinica",
		localField: "historia_clinica",
		foreignField:"_id",
		as:"datos_historia_clinica"}
},
{$project: {
	tipo_doc:1,
	nro_doc:1,
	nombre:1, 
	apellido:1,
	datos_historia_clinica:1}
}
]);
