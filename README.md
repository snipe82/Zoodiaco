# 🌟 LaBebita.com - Aplicación del Zodíaco

Una hermosa aplicación web que te ayuda a descubrir tu signo del zodíaco basado en tu fecha de nacimiento.

## ✨ Características

- 🎨 **Interfaz moderna y llamativa** con gradientes y animaciones
- 🔮 **Cálculo preciso** de signos del zodíaco
- 📱 **Diseño responsivo** para móviles y desktop
- ⚡ **API REST** para consultas de signos
- 🎉 **Animaciones de celebración** al descubrir tu signo

## 🚀 Cómo usar

### Opción 1: Ejecutar localmente
```bash
# Clonar el repositorio
git clone https://github.com/snipe82/Zoodiaco.git
cd Zoodiaco

# Instalar dependencias
npm install

# Ejecutar la aplicación
npm start
```

### Opción 2: Acceder online
Visita: [LaBebita.com](https://labebita.com) (cuando esté desplegado)

## 🛠️ Tecnologías utilizadas

- **Backend**: Node.js + Express
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Estilos**: Gradientes, animaciones CSS, diseño moderno
- **API**: RESTful endpoints

## 📁 Estructura del proyecto

```
Zoodiaco/
├── server.js          # Servidor Express
├── package.json       # Dependencias y configuración
├── public/
│   ├── index.html     # Página principal
│   ├── styles.css     # Estilos modernos
│   └── script.js      # Lógica del frontend
└── README.md          # Este archivo
```

## 🌐 Endpoints de la API

### GET /api/signo
Calcula el signo del zodíaco basado en día y mes.

**Parámetros:**
- `dia`: Número del día (1-31)
- `mes`: Número del mes (1-12)

**Ejemplo:**
```
GET /api/signo?dia=21&mes=6
```

**Respuesta:**
```json
{
  "signo": "Géminis",
  "simbolo": "♊",
  "elemento": "Aire",
  "descripcion": "Adaptable, comunicativo y versátil"
}
```

## 🎯 Signos del zodíaco incluidos

- ♈ Aries (21 mar - 20 abr)
- ♉ Tauro (21 abr - 21 may)
- ♊ Géminis (22 may - 21 jun)
- ♋ Cáncer (22 jun - 22 jul)
- ♌ Leo (23 jul - 22 ago)
- ♍ Virgo (23 ago - 22 sep)
- ♎ Libra (23 sep - 22 oct)
- ♏ Escorpio (23 oct - 21 nov)
- ♐ Sagitario (22 nov - 21 dic)
- ♑ Capricornio (22 dic - 19 ene)
- ♒ Acuario (20 ene - 18 feb)
- ♓ Piscis (19 feb - 20 mar)

## 🌟 Características destacadas

- **Animaciones suaves** al cargar la página
- **Efectos de estrellas flotantes** en el fondo
- **Transiciones elegantes** en los formularios
- **Validación de fechas** automática
- **Mensajes de error** amigables
- **Compartición de resultados** (si está disponible)

## 📱 Compatibilidad

- ✅ Chrome/Edge modernos
- ✅ Firefox
- ✅ Safari
- ✅ Navegadores móviles
- ✅ Diseño responsivo

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Si encuentras algún error o quieres mejorar la aplicación:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📊 Estado del Proyecto

- ✅ **Versión actual**: 1.0.0
- ✅ **Estado**: Producción
- ✅ **Última actualización**: Enero 2026
- 🚧 **Próximas features**:
  - Horóscopos diarios
  - Compatibilidad entre signos
  - Modo oscuro/claro
  - API pública para desarrolladores

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🙏 Créditos

- Desarrollado con ❤️ por LaBebita.com
- Iconos de signos: Unicode
- Fuentes: Google Fonts (Poppins)

---

**🌙 ¿Cuál es tu signo? ¡Descúbrelo ahora!**