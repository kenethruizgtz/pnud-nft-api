# API de Metadata para NFTs - Patrón OpenSea

## Estructura de la API

La API ahora sigue el patrón recomendado por OpenSea: `/api/<address>/<id>`

### Ejemplos de uso:

```
GET /api/0x1234567890123456789012345678901234567890/1
GET /api/0x1234567890123456789012345678901234567890/2
```

Donde:
- `0x1234567890123456789012345678901234567890` es la dirección del contrato NFT
- `1`, `2` son los token IDs numéricos específicos

## Respuesta de la API

La API devuelve metadata en formato estándar OpenSea:

```json
{
  "name": "Bosque Vivo",
  "description": "Proyecto de reforestación con enfoque en restauración de cuencas.",
  "image": "https://example.com/images/proj-001.png",
  "external_url": "https://example.com/projects/1",
  "attributes": [
    {
      "trait_type": "Category",
      "value": "Reforestación"
    },
    {
      "trait_type": "Region", 
      "value": "LATAM"
    },
    {
      "trait_type": "Goal (USD)",
      "value": 250000,
      "display_type": "number"
    },
    {
      "trait_type": "Start",
      "value": 1722470400,
      "display_type": "date"
    }
    // ... más atributos
  ]
}
```

## Beneficios del patrón OpenSea

1. **Compatibilidad con billeteras**: Las billeteras reconocen automáticamente este patrón
2. **Identificación única**: Cada NFT se identifica por contrato + token ID
3. **Estándar de la industria**: Sigue las mejores prácticas de la comunidad NFT
4. **Cacheo optimizado**: OpenSea y otros marketplaces pueden cachear eficientemente

## Configuración en el contrato NFT

En tu contrato NFT, configura el `baseURI` como:
```
https://tu-dominio.com/api/
```

Y el `tokenURI` será:
```
https://tu-dominio.com/api/0x1234567890123456789012345678901234567890/1
```
