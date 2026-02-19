# Ejercicio T1

![ej1](/public/ej1.png)

## T1.1 (2,5 puntos) Describe cada uno de los comandos que ha realizado el desarrollador Dev1 y valora si son correctos/incorrectos o necesarios/innecesario.

* **```git pull```:** Sirve para actualizar la versión local de un repositorio desde otro remoto. Es correcto, ya que Dev1 necesita obtener los últimos cambios añadidos al repositorio para poder continuar a programar.
* **```git add style.css```:** Añade el fichero ```style.css``` al índice o área de preparación. Es correcto, ya que Dev1 debe indicar qué ficheros deben incorporarse a la nueva versión antes de realizar estos cambios.
* **```git commit -m "new style"```:** Crea una nueva confirmación con el contenido actual del índice. Es correcto, ya que debe realizarse este comando para validar los cambios que se quieren incorporar en la nueva versión, además, el mensaje ```new style``` describe los cambios que incorpora la nueva versión.
* **```git push```:** Actualiza una o más ramas en un repositorio desde el repositorio local. Es correcto, ya que para que los demás desarrolladores puedan ver los nuevos cambios añadidos y trabajar sobre ellos, Dev1 deberá incorporar estos datos al repositorio remoto.

## T1.2 (2,5 puntos) Describe cada uno de los comandos que ha realizado el desarrollador Dev2 y valora si son correctos/incorrectos o necesarios/innecesario.

* **```git pull```:** Sirve para actualizar la versión local de un repositorio desde otro remoto. Es correcto, ya que Dev2 necesita obtener los últimos cambios añadidos al repositorio para poder continuar a programar. Y, en este caso, observar los nuevos cambios incorporados por Dev1.


# Ejercicio 2

![ej2](/public/ej2.png)

## T2.1 (2 puntos) El commit c7 se crea del merge entre la rama main y front-end. ¿Este commit incorpora los cambios introducidos por c2? ¿Y por c3? ¿Por qué?

Sí. El comando ```git merge``` incorpora los cambios de los últimos *commits* divergentes en la rama actual. Por lo tanto, c7 contendrá los cambios realizados en c5 y c6 que contienen los cambios incorporados en c3 y c2 respectivamente.