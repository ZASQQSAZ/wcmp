var APP_DATA = {
  "scenes": [
    {
      "id": "0-sector-clase-alta",
      "name": "sector clase alta",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 720,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.27169354455648786,
          "pitch": 1.4100349971764405,
          "rotation": 0,
          "target": "1-sector-medio"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-sector-medio",
      "name": "sector medio",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 720,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.8847496317507666,
          "pitch": 1.5707963267948966,
          "rotation": 0,
          "target": "2-sector-bajo-maquinaria"
        },
        {
          "yaw": 1.1758922615902332,
          "pitch": -1.5707963267948966,
          "rotation": 0,
          "target": "0-sector-clase-alta"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-sector-bajo-maquinaria",
      "name": "sector bajo maquinaria",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 720,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.2653570665714984,
          "pitch": -1.1578704513155884,
          "rotation": 0,
          "target": "1-sector-medio"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "wc",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
