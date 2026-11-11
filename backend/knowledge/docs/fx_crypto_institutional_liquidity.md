# Microestructura de Liquidez en Forex y Criptoactivos: ECNs, Firm Liquidity y Spreads
## Principios de LMAX Group, EBS y Foros Cuantitativos de Divisas

### 1. Modelos de Ejecucion Institucional: ECN vs Market Maker Retail
- **El Problema del Last Look**:
  - En el modelo tradicional de brokers retail (B-Book o agregadores OTC), los proveedores de liquidez (LP) tienen una ventana de gracia de 50 a 300 milisegundos tras recibir una orden para decidir si la aceptan o la rechazan (Last Look) si el precio se movio en su contra.
  - Esto produce tasas de rechazo asimetricas (*asymmetric reject ratios*): las ordenes a favor del trader son rechazadas frecuentemente, mientras que las que van a favor del LP son ejecutadas inmediatamente, generando slippage negativo sistematico.
- **Liquidez en Firme (Firm Liquidity - LMAX Model)**:
  - Todas las cotizaciones en el libro de ordenes central limit (*CLOB*) son vinculantes e irrevocables.
  - No existe rechazo ni requote. Esto garantiza simetria en la ejecucion y permite medir con precision matematica el costo real de las transacciones (Transaction Cost Analysis - TCA).

### 2. Estacionalidad y Ventanas de Liquidez Global en Forex y Cripto
- **Solapamiento Londres - Nueva York (13:00 a 17:00 UTC)**:
  - Concentra mas del 50% del volumen diario mundial de divisas y derivados de Bitcoin/Ethereum en sedes reguladas (CME / LMAX Digital).
  - En esta franja horaria los spreads en pares mayores (EUR/USD, GBP/USD) se estrechan a su minimo absoluto (frecuentemente entre 0.1 y 0.3 pips en sedes institucionales).
- **El 'Roll-over' de Nueva York (21:00 a 22:00 UTC / 17:00 EST)**:
  - Ventana critica donde los bancos liquidan y cobran las tasas de swap y financiacion.
  - La liquidez cae drasticamente y los spreads se ensanchan entre 5x y 10x respecto a la media diaria. La literatura advierte evitar entradas cuantitativas o ejecuciones automaticas durante estos 60 minutos para no sufrir ejecuciones fuera de spread.
