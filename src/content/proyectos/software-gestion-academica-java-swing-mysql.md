---
layout: post
title: "Sistema de gestión académica en Java Swing y MySQL"
#permalink: /software-gestion-academica-java-swing-mysql
imagenPrincipal: ../img/sistema-gestion-academica/2.webp
description: Sistema de gestión académica desarrollado en Java Swing y MySQL, utilizando los patrones MVC y POO. Este software de gestión escolar facilita la inscripción de estudiantes en cursos de colegios y universidades, permitiendo la asignación de cursos, horarios, salones y profesores. Además, cuenta con un sistema de roles para un control eficiente de usuarios y recursos educativos.
og_description: Sistema de gestión académica desarrollado en Java Swing y MySQL, utilizando los patrones MVC y POO. Este software de gestión escolar facilita la inscripción de estudiantes en cursos de colegios y universidades, permitiendo la asignación de cursos, horarios, salones y profesores. Además, cuenta con un sistema de roles para un control eficiente de usuarios y recursos educativos.
tituloTema: Sistema de Gestión Académica
fechaPublicacion: 2023-02-02
descripcionPrevia: Aplicación de escritorio para la gestión de estudiantes, profesores y cursos, con control de acceso basado en roles y persistencia de datos en MySQL.
imagenPrevia: "./img/sistema-gestion-academica/2.webp"
enlace: "https://github.com/santoslopez/sistema-gestion-academica"
mostrarEnlaceGitHub: true
tecnologias:
    - nombre: "Java"
      icono: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg"
    - nombre: "MySQL"
      icono: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg"
---
## **Plataforma para la gestión de horarios, docentes y estudiantes en instituciones educativas.**
Sistema de escritorio desarrollado bajo el paradigma de programación orientada a objetos (POO) en Java con persistencia relacional en MySQL, diseñado para centralizar los procesos administrativos y garantizzar la integridad de los registros académicos. 
<!--more-->
La aplicación implementa operaciones completas de gestión (CRUD) con control de acceso basado en roles para delimitar los permisos operativos de cada usuario; por ejemplo, el perfil administrador gestiona la estructura académica y asigna a los docentes los cursos y horarios correspondientes.

## Inicio de sesión
El módulo de autenticación valida las credenciales contra la base de datos antes de autorizar el acceso, notificando al usuario mediante mensajes de error controlados cuando el usuario o la contraseña son incorrectos.
![Inicio de sesión](img/sistema-gestion-academica/1.webp)

### Modalidad administrador
La pantalla principal del sistema de la modalidad administrador es la que aparece en la siguiente imagen.
<code>Pantalla principal</code>

![Pantalla principal administrador](img/sistema-gestion-academica/2.webp)

#### Usuarios
En la opción de usuarios se puede registrar, listar los usuarios registrados y modificar sus datos.
![Opciones de usuarios](img/sistema-gestion-academica/3.webp)

**Validar registro de usuarios**
![Campos requeridos en registro de usuarios](img/sistema-gestion-academica/4.webp)

**Registro exitoso de usuarios (profesores, estudiantes)**
![Registro exitoso de usuarios (profesores, estudiantes)](img/sistema-gestion-academica/5.webp)

**Listado de usuarios**
![Registro exitoso de usuarios (profesores, estudiantes)](img/sistema-gestion-academica/6.webp)

#### Facultad
![Opciones de facultad](img/sistema-gestion-academica/7.webp)

Se realizan todas las validaciones adecuadas como **verificar que el nombre no exista** o que los datos no sean vacíos.
![Registrar facultad](img/sistema-gestion-academica/8.webp)

<div class="icon-text-wrapper">
    <a href="https://github.com/santoslopez/sistema-gestion-academica" class="enlacesSkills" title="Perfil de GitHub">
    Código en GitHub
    </a>
</div>


