// ==========================================
// Submenú de clonar proyecto
// Conecta con la lógica del model clonarModel.js
// ==========================================

const inquirer = require('inquirer');
const chalkTheme = require('../../config/chalkTheme');
const {
    clonarProyecto
} = require('../../models/clonarModel.js');

async function showClonarProyecto() {
    console.clear();
    console.log(chalkTheme.section('\n[Clonar Proyecto]\n'));
  
    const { opcion } = await inquirer.prompt([
      {
        type: 'list',
        name: 'opcion',
        message: chalkTheme.title('¿Qué deseas hacer?'),
        choices: [
          chalkTheme.option('1. Clonar proyecto'),
          chalkTheme.exit('0. Volver al menú principal')
        ]
      }
    ]);

    switch (opcion) {
        case chalkTheme.option('1. Clonar proyecto'):
          await clonarProyecto();
          break;
        case chalkTheme.exit('0. Volver al menú principal'):
          return;
    }

    await inquirer.prompt([
        {
          type: 'input',
          name: 'pause',
          message: chalkTheme.info('\nPresiona ENTER para continuar...')
        }
      ]);
    
  return await showClonarProyecto();
}

module.exports = showClonarProyecto;