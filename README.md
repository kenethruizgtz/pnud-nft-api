# 🌱 PNUD NFT API - Proyectos de Impacto Ambiental

[![Next.js](https://img.shields.io/badge/Next.js-14.0.0-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0.0-blue)](https://www.typescriptlang.org/)
[![OpenSea Compatible](https://img.shields.io/badge/OpenSea-Compatible-2081E2)](https://opensea.io/)

API REST para proyectos de impacto ambiental con metadata NFT compatible con OpenSea/ERC-721, siguiendo el patrón recomendado por OpenSea para máxima compatibilidad con billeteras y marketplaces.

## Estructura del Proyecto

```
/lib/projects.ts                    # Tipos TypeScript y base de datos en memoria
/pages/api/projects/[id].ts         # Endpoint para obtener proyecto por ID
/pages/api/[address]/[id].ts        # Endpoint para metadata OpenSea/ERC-721 (patrón OpenSea)
```

## Endpoints Disponibles

### 1. Obtener Proyecto por ID
**GET** `/api/projects/[id]`

Devuelve la estructura completa del proyecto en formato JSON nativo.

**Ejemplo:**
```bash
GET /api/projects/1
```

**Respuesta:**
```json
{
  "project_id": "1",
  "name": "Bosque Vivo",
  "category": "Reforestación",
  "region": "LATAM",
  "organization": {
    "name": "Fundación Verde",
    "verified": true
  },
  "funding": {
    "goal_usd": 250000,
    "raised_usd": 78000,
    "percentage_completed": 31.2,
    "token_price_usd": 2,
    "tokens_available": 86100,
    "investors": 412,
    "start_date": "2025-08-01",
    "end_date": "2026-02-01"
  },
  "impact": {
    "co2_compensated_tons": 1340,
    "species_protected": 28,
    "communities_benefited": 6,
    "local_jobs_created": 24
  },
  "roadmap": [
    { "milestone": "Fase 1: Viveros", "date": "2025-09-15", "status": "completed" },
    { "milestone": "Fase 2: Siembra", "date": "2025-11-30", "status": "in_progress" }
  ],
  "updates": [
    { "date": "2025-09-01", "title": "Terreno asegurado", "details": "Contrato firmado con municipalidad." }
  ],
  "description": "Proyecto de reforestación con enfoque en restauración de cuencas.",
  "image_url": "https://example.com/images/proj-001.png",
  "external_url": "https://example.com/projects/1"
}
```

### 2. Obtener Metadata OpenSea/ERC-721
**GET** `/api/[address]/[id]`

Devuelve metadata compatible con estándares OpenSea/ERC-721 para NFTs siguiendo el patrón recomendado por OpenSea.

**Parámetros:**
- `address`: Dirección del contrato NFT (ej: `0x1234567890123456789012345678901234567890`)
- `id`: Token ID del proyecto (ej: `1`)

**Ejemplo:**
```bash
GET /api/0x1234567890123456789012345678901234567890/1
```

**Respuesta:**
```json
{
  "name": "Bosque Vivo",
  "description": "Proyecto de reforestación con enfoque en restauración de cuencas.",
  "image": "https://example.com/images/proj-001.png",
  "external_url": "https://example.com/projects/1",
  "attributes": [
    { "trait_type": "Category", "value": "Reforestación" },
    { "trait_type": "Region", "value": "LATAM" },
    { "trait_type": "Org", "value": "Fundación Verde" },
    { "trait_type": "Org Verified", "value": "yes" },
    { "trait_type": "Goal (USD)", "value": 250000, "display_type": "number" },
    { "trait_type": "Raised (USD)", "value": 78000, "display_type": "number" },
    { "trait_type": "Completion (%)", "value": 31.2, "display_type": "number" },
    { "trait_type": "CO₂ (t) compensated", "value": 1340, "display_type": "number" },
    { "trait_type": "Species protected", "value": 28, "display_type": "number" },
    { "trait_type": "Communities benefited", "value": 6, "display_type": "number" },
    { "trait_type": "Local jobs created", "value": 24, "display_type": "number" },
    { "trait_type": "Start", "value": 1722470400, "display_type": "date" },
    { "trait_type": "End", "value": 1735689600, "display_type": "date" },
    { "trait_type": "Roadmap items", "value": 2, "display_type": "number" },
    { "trait_type": "Last update", "value": 1725148800, "display_type": "date" }
  ]
}
```

## Proyectos de Ejemplo

- **1**: Bosque Vivo (Reforestación)
- **2**: Océano Limpio (Conservación Marina)

## Características

- ✅ Tipos TypeScript completos
- ✅ Base de datos en memoria para pruebas
- ✅ Cache headers optimizados
- ✅ Metadata compatible con OpenSea/ERC-721
- ✅ Manejo de fechas en formato Unix para OpenSea
- ✅ Atributos con display_type para números y fechas
- ✅ URLs de imagen y enlace externo configurables

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Instalación
```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/pnud-nft-api.git
cd pnud-nft-api

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev
```

### Probar la API
Una vez ejecutando, prueba los endpoints:
- `http://localhost:3001/api/projects/1` - Datos del proyecto
- `http://localhost:3001/api/0x1234567890123456789012345678901234567890/1` - Metadata NFT

## Configuración en el Contrato NFT

Para usar esta API en tu contrato NFT, configura el `baseURI` como:

```solidity
function _baseURI() internal view override returns (string memory) {
    return "https://tu-dominio.com/api/";
}
```

El `tokenURI` será automáticamente:
```
https://tu-dominio.com/api/0x1234567890123456789012345678901234567890/1
```

## Personalización

Para agregar más proyectos, edita el objeto `PROJECTS` en `/lib/projects.ts`.

Para modificar el mapeo de metadata, edita la función `toOpenSeaMetadata` en `/pages/api/[address]/[id].ts`.

## Beneficios del Patrón OpenSea

- ✅ **Compatibilidad con billeteras**: Las billeteras reconocen automáticamente este patrón
- ✅ **Identificación única**: Cada NFT se identifica por contrato + token ID  
- ✅ **Estándar de la industria**: Sigue las mejores prácticas de la comunidad NFT
- ✅ **Cacheo optimizado**: OpenSea y otros marketplaces pueden cachear eficientemente

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 👥 Equipo

- **Desarrollo**: Equipo PNUD
- **Contacto**: [tu-email@pnud.org]

## 📞 Soporte

Si tienes preguntas o necesitas ayuda, por favor:
- Abre un [issue](https://github.com/tu-usuario/pnud-nft-api/issues)
- Contacta al equipo de desarrollo
