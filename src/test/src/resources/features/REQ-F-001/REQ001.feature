Feature: Registro de datos del participante

    Como trabajador de la empresa
    Quiero ingresar mis datos personales antes de iniciar el juego
    Para registrar mi participación y asociar mis resultados a mi identidad

    #BUGS
    # SIN BUGS DE MOMENTO

    #HAPPY PATH 

    #ESTADO: EXITOSO
    @HP @CP-01
    Scenario Outline: Registro exitoso con datos válidos - <descripción>
        Given que el usuario se encuentra en la pantalla principal de SSTMON
        When el usuario ingresa "<nombre_completo>" en el campo nombre completo
        And ingresa "<DNI>" en el campo DNI
        And ingresa "<cargo>" en el campo cargo
        And hace clic en el botón "Comenzar Misión"
        Then el usuario debe acceder a la pantalla de selección de misión
        Examples:
            | nombre completo       | DNI       | cargo                       | descripción                    |
            | Juan Perez Soto       | 76543210  | Supervisor SST              | datos sin tilde                |
            | Abél López Martínez   | 87654321  | Técnico SST                 | datos con tilde                |
            | Edwin Ñuñez García    | 98765432  | Ing. Electrónico            | datos con Ñ                    |
            | Jose Curipaco Quispe  | 12345678  | QA Engineer 2 - Colombia    | datos con caracteres especiales|

    #ESTADO: EXITOSO - ACTUALIZAR CP
    @HP @CP-05
    Scenario: Reproducción automática de música al ingresar
        Given que el usuario ingresa a la aplicación SSTMON
        When el sistema debe reproducir automáticamente la música de fondo
        Then la música debe escucharse sin interrupciones

    #ESTADO: EXITOSO - ACTUALIZAR CP
    @HP @CP-06
    Scenario: Persistencia de música entre pantallas
        Given que la música de fondo se encuentra reproduciéndose
        When el usuario navega hacia la pantalla de selección de misión
        Then la música debe continuar reproduciéndose
        And la música no debe reiniciarse

    #NEGATIVE PATH 


    #ESTADO: EXITOSO
    @NP @CP-07
    Scenario Outline: Validación de campos obligatorios vacíos
        Given que el usuario se encuentra en el formulario principal
        And completa todos los campos excepto el campo <campo_obligatorio>
        When hace clic en el botón "Comenzar Misión"
        Then el sistema debe impedir el inicio de la misión
        And se muestra el mensajde de error que dice "<mensaje_validación>"
        Examples:
            | campo_obligatorio  | mensaje_validación                         |
            | NOMBRE COMPLETO    | El campo nombre completo es requerido      |
            | DNI                | El campo DNI es requerido                  |
            | CARGO              | El campo cargo es requerido                |

    #ESTADO: EXITOSO
    @NP @CP-08
    Scenario: Validación de DNI incompleto
        Given que el usuario se encuentra en el formulario principal
        And se ingresa el campo nombre completo y cargo
        When el usuario ingresa "12345" en el campo DNI
        And hace clic en el botón "Comenzar Misión"
        Then debe mostrar un mensaje indicando que diga "El DNI debe tener exactamente 8 dígitos"

    #ESTADO: EXITOSO - ACTUALIZAR CP, LO MODIFIQUE EL FE PARA QUE NO DEJE NI ESCRIBIR LETRAS
    @NP@CP-09
    Scenario: Validación de DNI con caracteres no numéricos
        Given que el usuario se encuentra en el formulario principal
        When el usuario ingresa "12AB567C" en el campo DNI
        Then debe mostrar un mensaje que diga "El DNI solo debe contener números"

    #ESTADO: EXITOSO - ACTUALIZAR CP, MODIFIQUE EL FE PARA NO ESCRIBIR MAS DE 8 DIGITOS
    @NP @CP-10
    Scenario: Validación de límite máximo del DNI
        Given que el usuario se encuentra en el formulario principal
        When el usuario ingresa "123456789" en el campo DNI
        Then el sistema no debe permitir más de 8 caracteres

    @NP@CP-11
    Scenario: Validación de longitud máxima del nombre completo
        Given que el usuario se encuentra en el formulario principal
        When el usuario ingresa un nombre mayor a 50 caracteres
        Then el sistema debe impedir el exceso de caracteres

    #ESTADO: EXITOSO - ACTUALIZAR CP, MODIFIQUE EL FE PARA QUE NO DEJE ESCRIBIR CARACTERES ESPECIALES NI NUMEROS
    @NP @CP-12
    Scenario: Validación de caracteres inválidos en nombre completo
        Given que el usuario se encuentra en el formulario principal
        When el usuario ingresa "Juan123@@@" en el campo nombre completo
        Then el sistema debe rechazar caracteres especiales y números

    @NP@CP-13
    Scenario: Validación de longitud máxima del cargo
        Given que el usuario se encuentra en el formulario principal
        When el usuario ingresa un cargo mayor a 50 caracteres
        Then el sistema debe impedir el exceso de caracteres


    #EDGE CASES

    #ESTADO: EXITOSO
    @EC @CP-15
    Scenario: Validación de campos con solo espacios vacíos
        Given que el usuario se encuentra en el formulario principal
        When el usuario ingresa "     " en todos los campos
        And hace clic en "Comenzar Misión"
        Then el sistema debe considerar los campos como vacíos

    @EC @CP-16
    Scenario: Prevención de inyección de scripts
        Given que el usuario se encuentra en el formulario principal
        When el usuario ingresa "<script>alert('XSS')</script>" en el campo nombre completo
        Then el sistema debe sanitizar la entrada
        And no debe ejecutar scripts