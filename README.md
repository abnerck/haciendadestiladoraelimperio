# Hacienda Destiladora El Imperio

Landing page premium para Hacienda Destiladora El Imperio y Hotel El Imperio en Tequila, Jalisco.

## Desarrollo local

```bash
pip install -r requirements.txt
python app.py
```

Abrir:

```text
http://127.0.0.1:5000/
```

## Despliegue

El sitio puede servirse como HTML estatico desde la raiz del dominio. El script `install-hacienda-domain.sh` instala el paquete generado en el VPS y configura nginx para:

```text
haciendadestiladoraelimperio.com
www.haciendadestiladoraelimperio.com
```
