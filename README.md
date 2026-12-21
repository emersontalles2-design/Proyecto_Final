# Proyecto — Portafolio web

## Páginas maquetadas

- **Inicio (`index.html`):** presentación, resumen profesional, proyectos destacados, tecnologías, formación y llamada de contacto.
- **Perfil y trayectoria (`perfil.html`):** perfil profesional, habilidades, experiencia laboral, formación académica y credenciales.
- **Proyectos (`proyectos.html`):** catálogo de siete proyectos con categorías, filtros y contador de resultados.
- **Contacto (`contacto.html`):** canales de contacto, formulario, áreas en las que aportar valor y enlaces a otras páginas.

## Componentes

- Cabecera común con marca, navegación y estado de disponibilidad.
- Navegación móvil que se abre y se cierra mediante CSS.
- Enlace para saltar al contenido principal y pie de página con navegación y contacto.
- Secciones de presentación y llamadas a la acción.
- Tarjetas para proyectos, habilidades, experiencia, formación, credenciales y áreas de valor.
- Formulario de contacto que prepara un mensaje en el cliente de correo del visitante; no envía los datos a un servidor.

Las clases siguen principalmente BEM, con bloques específicos por página (`home`, `profile`, `projects` y `contact`) y estilos compartidos para la navegación y el pie de página.

## JavaScript

- `js/proyectos.js`: genera las tarjetas del catálogo desde los datos de cada proyecto y permite filtrarlas por categoría. También actualiza el contador de resultados.
- `js/contacto.js`: valida los campos obligatorios y el formato del correo electrónico, muestra mensajes junto a los campos y enfoca el primer campo inválido. Si el formulario es válido, abre el cliente de correo del visitante mediante `mailto:`.

## Navegación entre páginas

La cabecera, el menú móvil y el pie de página permiten navegar entre las cuatro páginas:

```mermaid
flowchart LR
    inicio["Inicio<br/>index.html"]
    perfil["Perfil y trayectoria<br/>perfil.html"]
    proyectos["Proyectos<br/>proyectos.html"]
    contacto["Contacto<br/>contacto.html"]

    inicio <--> perfil
    inicio <--> proyectos
    inicio <--> contacto
    perfil <--> proyectos
    perfil <--> contacto
    proyectos <--> contacto
```

## Adaptaciones respecto al diseño

- Se sustituyeron los textos y las imágenes generados con IA para la PEC 3 por mis datos e imágenes reales.
- Se cambiaron algunos iconos por iconos de la biblioteca Remix Icon.
- Se modificó el menú: se eliminaron el texto «[DISPONIBLE] Contactar» y el icono que lo acompañaba.
- Se utilizó Claude como apoyo para implementar algunos efectos `hover` en CSS y para corregir errores al crear la validación del formulario en `js/contacto.js`.
