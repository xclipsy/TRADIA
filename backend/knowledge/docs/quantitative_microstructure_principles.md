# Base de Conocimiento Cuantitativa: Microestructura, Dark Pools y Slippage
## Compilación de Principios de Foros Profesionales (QuantConnect, Quantopian, Elite Trader) y Literatura Académica

### 1. Dinámica de Mercados Iluminados (Lit) vs Mercados Oscuros (Dark Pools)
- **Definición y Propósito**: Los Dark Pools y sistemas de cruce alternativo (ATS) fueron diseñados para que las instituciones financieras puedan mover grandes bloques de acciones (órdenes Large in Scale - LIS) sin revelar su intención al libro de órdenes público, mitigando el impacto de mercado adverso (market impact).
- **Interpretación del Flujo**:
  - Un incremento súbito en el volumen de Dark Pools (superando el 15%-20% del volumen consolidado de una acción) suele indicar acumulación o distribución institucional silenciosa previa a catalizadores o rebalanceos.
  - La fragmentación de liquidez entre bolsas públicas (NYSE, NASDAQ, Cboe) y centros oscuros incrementa el riesgo de selección adversa (*adverse selection*) para operadores retail que envían órdenes de mercado indiscriminadamente.

### 2. Microestructura y Subastas de Cierre (Closing Auctions / MOC)
- **Concentración de Liquidez**: Históricamente, más del 30%-40% del notional diario de acciones de gran capitalización (large-caps) se concentra en los últimos 15 minutos de negociación y en la Subasta de Cierre (Market On Close - MOC).
- **Mecanismo Institucional**: Fondos mutuos indexados y fondos cotizados en bolsa (ETFs) ejecutan la mayor parte de sus transacciones en la subasta de cierre para minimizar el error de seguimiento (*tracking error*) respecto al precio de referencia oficial.
- **Riesgo Operativo**: La alta volatilidad en los desequilibrios de subasta (*Auction Imbalance*) puede generar deslizamientos de precios pronunciados si no se utilizan órdenes limitadas o estrategias de ejecución TWAP/VWAP.

### 3. Presión Agresora vs Pasiva (Order Flow Dynamics)
- **Concepto Cuantitativo**: Un trade se clasifica como *Buyer-Initiated* (agresor comprador) si la transacción se liquida al precio de oferta de venta (Ask o superior), indicando urgencia por entrar. Por el contrario, un *Seller-Initiated* se liquida al Bid o inferior.
- **Métrica Delta Acumulado (CVD)**: El balance neto entre compras agresivas y ventas agresivas predice la dirección del precio a corto plazo con mayor precisión que el volumen simple.
- **Divergencias**: Si el precio hace nuevos máximos pero el volumen agresor comprador disminuye (divergencia bajista), los traders institucionales suelen interpretar un agotamiento de liquidez en el lado vendedor.

### 4. Gestión de Riesgo y Control de Slippage en Trading Algorítmico
- **Coste de Transacción Real (TCA)**: El coste de operar no se limita a las comisiones del broker. Se compone de:
  - **Spread bid-ask**: El peaje inmediato por cruzar el libro.
  - **Slippage**: Desviación entre el precio esperado y el precio de ejecución real.
  - **Impacto de mercado**: El movimiento inducido por el tamaño relativo de la propia orden frente a la liquidez disponible en los tres primeros niveles del libro de órdenes.
- **Regla Áurea de Asignación de Capital**: Los algoritmos cuantitativos nunca deben arriesgar más del 0.5% al 1% del valor total de la cartera en una sola posición sin cobertura delta o stop paramétrico basado en ATR (Average True Range).
