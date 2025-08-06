const { ObjectId } = require('mongodb');
const inquirer = require('inquirer');
const chalkTheme = require('../config/chalkTheme');
const getDB = require('../config/mongoClient');

async function clonarProyecto() {

    const db = await getDB();
    const proyectos = await db.collection('proyectos').find().toArray();

    
    if (proyectos.length === 0) {
      console.log(chalkTheme.warning('\n⚠️ No hay proyectos registrados. Debes crear uno primero.\n'));
      return;
    }
  

    const { proyectoId } = await inquirer.prompt([
      {
        type: 'list',
        name: 'proyectoId',
        message: 'Selecciona el proyecto que deseas clonar:',
        choices: proyectos.map(p => ({
          name: `${p.titulo} (Contrato: ${p.contratoTitulo})`, 
          value: p._id.toString() 
        }))
      }
    ]);
  
    
    const proyectoSeleccionado = proyectos.find(p => p._id.toString() === proyectoId);

    const contratos = await db.collection('contratos').find().toArray();

    
    if (contrato.length === 0) {
      console.log(chalkTheme.warning('\n⚠️ No hay contratos registrados. Debes crear uno primero.\n'));
      return;
    }
  
    
    const { contratoId } = await inquirer.prompt([
      {
        type: 'list',
        name: 'contratoId',
        message: 'Selecciona el contrato que deseas clonar:',
        choices: contrato.map(p => ({
          name: `${p.titulo} (Contrato: ${p.contratoTitulo})`, 
          value: p._id.toString() 
        }))
      }
    ]);
  

    const contratoSeleccionado = contrato.find(p => p._id.toString() === contratoId);

    const entregable = await db.collection('entregable').find().toArray();


    if (entregable.length === 0) {
      console.log(chalkTheme.warning('\n⚠️ No hay entregables registrados. Debes crear uno primero.\n'));
      return;
    }
  

    const { entregableId } = await inquirer.prompt([
      {
        type: 'list',
        name: 'entregableId',
        message: 'Selecciona el entregable que deseas clonar:',
        choices: entregable.map(p => ({
          name: `${p.titulo} (Entregable: ${p.entregableTitulo})`, 
          value: p._id.toString() 
        }))
      }
    ]);
  

    const entregableSeleccionado = entregable.find(p => p._id.toString() === entregableId);

}

module.exports = {
    clonarProyecto
};