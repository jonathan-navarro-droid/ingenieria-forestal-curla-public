# Ingeniería Forestal CURLA

Sitio académico e informativo de la carrera de Ingeniería Forestal de CURLA, UNAH. Presenta información de la carrera, experiencias, recursos y enlaces institucionales.

## Contenido

- Perfil profesional, áreas de aplicación y plan de estudios con enlaces al PDF y al flujograma.
- Experiencias forestales con filtros por categoría, fotografías y videos.
- Biblioteca de documentos autorizados con búsqueda por título y categoría o código de asignatura. Los códigos indican relaciones temáticas, no una asignación oficial de los materiales.
- Vista previa del plan de estudios informativo de 2024, el flujograma de 2019 y los documentos PDF; el archivo ZIP se descarga.
- Calculadoras orientativas de área basal, volumen, pendiente y densidad.
- Conversor WGS 84 entre grados decimales, grados/minutos/segundos y UTM, con Proj4js 2.23.1 (licencia MIT en `assets/vendor/proj4/`).
- Enlaces institucionales, redes sociales y ubicación.
- Vista previa de modo oscuro activable desde la navegación.

Los datos de proyectos, eventos e indicadores se publican únicamente cuando cuentan con información verificable. Las fechas, ubicaciones y autorías pendientes de confirmar se identifican en el sitio.

## Repositorio compartido

Accede a los documentos e imágenes disponibles en [Google Drive](https://drive.google.com/drive/folders/1L-0xjFnogaB7v-O6xennfs9e6Vh3fuHN?usp=drive_link). El acceso depende de los permisos de tu cuenta.

## Archivos principales

- `index.html`: estructura, contenido y navegación.
- `styles.css` y `site.css`: estilos generales, identidad visual y adaptación móvil.
- `site.js`: menú, filtros, búsqueda, galería ampliada y calculadoras.
- `coordinates.js`: conversor de coordenadas.
- `assets/`: emblema, documentos, fotografías y videos.
- `preview.html`: redirige al inicio del sitio.

## Publicación y desarrollo local

GitHub Pages publica el contenido de la rama `main` mediante `.github/workflows/pages.yml`.

Para probar el sitio localmente:

```sh
python3 -m http.server 5500 --bind 127.0.0.1
```

Abre `http://localhost:5500/` en el navegador. La información académica de la carrera se basa en el [portal oficial de Ingeniería Forestal de CURLA](https://curla.unah.edu.hn/oferta-academica/ingenierias/ingenieria-forestal/).
