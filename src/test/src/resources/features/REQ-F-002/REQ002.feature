Feature: Selección de Misión

    Como participante del juego SSTMON
    Quiero seleccionar el tipo de misión que me corresponde
    Para responder preguntas relacionadas con mi área de trabajo

    #ESTADO: EXITOSO
    Scenario: Visualización correcta de las misiones disponibles
        Given que el usuario completó correctamente el formulario inicial
        And le da click en el botón "Comenzar Misión"
        Then el sistema debe mostrar la misión "Personal Administrativo"
        And debe mostrar la misión "Personal Operativo"
        And ambas misiones deben visualizarse correctamente

    #ESTADO: EXITOSO
    Scenario: Selección correcta de misión administrativa
        Given que el usuario se encuentra en la pantalla de selección de misión
        When el usuario selecciona la misión "Personal Administrativo"
        Then el sistema debe almacenar la misión seleccionada
        And debe redirigir al cuestionario correspondiente
        And debe cargar las preguntas de "Personal Administrativo"

    #ESTADO: EXITOSO
    Scenario: Selección correcta de misión operativa
        Given que el usuario se encuentra en la pantalla de selección de misión
        When el usuario selecciona la misión "Personal Operativo"
        Then el sistema debe almacenar la misión seleccionada
        And debe redirigir al cuestionario correspondiente
        And debe cargar las preguntas de "Personal Operativo"

    #INTEGRODAD DE DATOS

    #ESTADO: EXITOSO
    Scenario: Persistencia de misión seleccionada
        Given que el usuario seleccionó la misión "Personal Operativo"
        When el usuario finaliza el cuestionario
        Then el resultado almacenado debe contener la misión "Personal Operativo"

    #ESTADO: EXITOSO
    Scenario: Validación de preguntas correspondientes a la misión
        Given que el usuario seleccionó la misión "Personal Administrativo"
        When inicia el cuestionario
        Then el sistema solo debe mostrar preguntas de la misión administrativa
        And no debe mostrar preguntas operativas

    #ESTADO: EXITOSO
    Scenario: Actualización de página durante selección
        Given que el usuario seleccionó una misión
        When actualiza la página manualmente
        Then el sistema debe manejar correctamente el estado de la selección
        And no debe generar errores inesperados