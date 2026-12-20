# Asociación de Ingeniería Forestal CURLA

Sitio informativo basado en HTML5 para la Asociación de Ingeniería Forestal CURLA.

## Recursos integrados

- Símbolo forestal original en `emblema-carrera.svg`, inspirado en árboles nativos, cuencas y raíces; favicon simplificado en `favicon.svg`.
- Plan de estudios oficial en `assets/Plan-de-estudios-Forestal.pdf`.
- Flujograma de alta resolución en `assets/flujograma/flujograma-asociacion.svg`, con el PDF oficial disponible para descargar.
- Fotografías de prácticas, recorridos y actividades académicas en `assets/experiencias/`.
- Fotografías locales de prácticas y grupos estudiantiles en `assets/galeria/` y `assets/experiencias/`.
- Información de la carrera basada en el [portal oficial de Ingeniería Forestal de CURLA](https://curla.unah.edu.hn/oferta-academica/ingenierias/ingenieria-forestal/).

El flujograma corresponde al documento publicado en CURLA en 2018; el propio gráfico indica revisión en marzo de 2015. Puede abrirse y descargarse desde la sección Plan de estudios.

## Interacciones

- Navegación adaptable con menú para pantallas pequeñas.
- Secciones desplegables con los campos y ejes de formación descritos por la UNAH.
- Vista ampliada de las fotografías publicadas.

## Editar y publicar cambios

El sitio es estático y no incluye un editor público ni una pantalla de administración. Los visitantes solo pueden ver el contenido publicado; las cargas y modificaciones locales desde el navegador no se guardan ni se comparten.

Para modificar el sitio, inicia sesión en GitHub con una cuenta que tenga permiso de escritura en el repositorio y edita los archivos:

- `index.html`: textos, enlaces y secciones.
- `styles.css`: colores, tipografía y diseño.
- `assets/`: fotografías, documentos y otros recursos.

Guarda los cambios en la rama configurada para GitHub Pages. GitHub publicará esa versión; cualquier cambio publicado será visible para todas las personas que visiten la página. Para que solo tú puedas modificar lo publicado, no concedas permiso de escritura a otras cuentas del repositorio.

GitHub Pages no proporciona autenticación para un editor dentro del sitio. El acceso privado para editar se controla desde GitHub, no desde la página pública.

## Repositorio de documentos

La sección de documentos incluye la carpeta compartida de Google Drive:

```text
https://drive.google.com/drive/folders/1L-0xjFnogaB7v-O6xennfs9e6Vh3fuHN?usp=drive_link
```

## Uso

```text
py -m http.server 5500 --bind 0.0.0.0
```

Abre `http://localhost:5500/` en el mismo equipo. Para acceder desde otro dispositivo de la red, reemplaza `localhost` por la dirección IP local del equipo que ejecuta el servidor.
