# Algoritmos de Ejecucion Institucional: VWAP, TWAP y Implementation Shortfall
## Consenso de Best Execution en Elite Trader y Literatura Institucional de Almgren-Chriss

### 1. Modelo de Almgren-Chriss para Impacto de Mercado
- **Componentes del Costo Total de Ejecucion**:
  - **Impacto Temporal**: Desviacion transitoria del precio debida al consumo de liquidez inmediata en el libro. El precio tiende a recuperarse parcialmente una vez que cesa la presion de la orden.
  - **Impacto Permanente**: Desplazamiento permanente en el precio medio que refleja la nueva informacion incorporada al mercado por el volumen operado.
- **Trade-off Riesgo vs Costo**: Operar demasiado rapido reduce el riesgo de varianza del mercado (volatilidad), pero dispara el costo de impacto temporal. Operar demasiado lento reduce el impacto, pero expone la ejecucion al riesgo direccional adverso del mercado (Timing Risk).

### 2. Algoritmos de Ejecucion Estandar en Buy-Side
- **VWAP (Volume Weighted Average Price)**:
  - Distribuye las ordenes en funcion de la curva historica intradia de volumen en forma de U (U-shaped intraday volume profile: maximo volumen en la apertura y en el cierre, valle entre las 11:30 y las 14:00 EST).
  - Benchmark preferido por fondos institucionales para evaluar si un broker ejecuto por encima o por debajo del precio medio ponderado del mercado.
- **TWAP (Time Weighted Average Price)**:
  - Divide la orden en micro-lotes de tamano uniforme enviados a intervalos constantes de tiempo.
  - Recomendado en mercados iliquidos o en activos con volumen impredecible donde replicar la curva VWAP generaria senales evidentes de footprint institucional.
- **POV (Percentage of Volume)**:
  - Limita la tasa de ejecucion a un porcentaje constante del volumen del mercado (ej. participar como maximo en el 5% al 10% de cada barra de 1 minuto). Evita mover el precio en periodos de sequia de liquidez.

### 3. Ordenes Iceberg y Algoritmos Stealth
- **Mecanica**: Una orden limite de gran tamano (ej. 100,000 acciones) se divide en un tamano visible pequeno (ej. 1,000 acciones). Cuando el lote visible es ejecutado, el algoritmo regenera automaticamente el siguiente tramo en el libro.
- **Deteccion Institucional**: Los algoritmos HFT detectan Icebergs mediante micro-sondeos (*latency probing*): si una orden limite de 1,000 acciones se ejecuta y reaparece casi instantaneamente en el mismo nivel de precio decenas de veces seguidas, el sistema asume la existencia de un Iceberg oculto y ajusta sus cotizaciones en consecuencia.
