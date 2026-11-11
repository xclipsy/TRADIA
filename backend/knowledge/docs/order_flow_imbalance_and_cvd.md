# Order Flow Imbalance (OFI), Cumulative Volume Delta (CVD) y Mecanica de Order Books
## Compilacion de Literatura Cuantitativa (Hasbrouck, Cont-Kukanov-Stoikov) y Consenso en QuantConnect

### 1. Definicion Matematica de Order Flow Imbalance (OFI)
- **Concepto Cuantitativo**: El Order Flow Imbalance (OFI) cuantifica el desequilibrio de oferta y demanda generado tanto por ordenes limite (cambios en el Bid/Ask size) como por ordenes de mercado (agresores) en el nivel 1 y nivel 2 del libro de ordenes.
- **Formula Empirica**:
  - Si el mejor precio Bid sube: el flujo comprador es el nuevo tamano en Bid.
  - Si el mejor precio Bid se mantiene: el flujo es la variacion en el tamano disponible (Delta Bid Size).
  - Si el mejor precio Bid cae: el flujo es negativo equivalente al tamano que fue consumido o cancelado.
- **Poder Predictivo**: Investigaciones de Rama Cont et al. demuestran una relacion lineal estadisticamente robusta (R-cuadrado > 0.65 en horizontes de 1 a 10 minutos) entre el OFI acumulado y el cambio contemporaneo en el precio medio (Mid-Price Return).

### 2. Cumulative Volume Delta (CVD) y Divergencias Institucionales
- **Calculo**: CVD = Sumatoria acumulada de (Volumen Taker Buy - Volumen Taker Sell).
- **Lectura en Mesas de Dinero Prop**:
  - **Divergencia Alcista de Absorcion**: El precio marca un nuevo minimo relativo pero el CVD no hace un nuevo minimo (incluso sube). Indica que operadores pasivos institucionales estan absorbiendo todas las ventas en ordenes limite (Icebergs), agotando a los vendedores agresivos.
  - **Divergencia Bajista de Distribucion**: El precio marca un nuevo maximo pero el CVD declina. Revela que el rompimiento esta carente de compradores reales y esta sustentado unicamente por la ausencia transitoria de liquidez en el Ask.

### 3. Toxic Flow y Metricas VPIN (Volume-Synchronized Probability of Toxicity)
- **Definicion de Toxicidad de Flujo (Easley, Lopez de Prado, O'Hara)**: Probabilidad de que los operadores en el mercado posean informacion privada superior antes de un catalizador macro o corporativo.
- **Senal VPIN**:
  - Mide la asimetria de volumen entre compras y ventas agrupadas en bloques de volumen constante (Volume Buckets) en lugar de intervalos fijos de tiempo.
  - Valores de VPIN superiores al percentil 90 se consideran criticos: alertan a los creadores de mercado (Market Makers) para retirar liquidez del libro o ampliar los spreads, lo que suele preceder a eventos de flash crash o micro-liquidaciones en cascada.
