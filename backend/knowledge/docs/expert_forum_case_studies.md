# Casos Prácticos y Consenso de Foros Cuantitativos (QuantConnect / Elite Trader)

### Caso 1: Detección de Falsos Rompimientos mediante Volumen Clasificado
- **Problema Planteado en Foros Cuantitativos**: ¿Cómo distinguir una ruptura alcista genuina de una trampa de liquidez en acciones de alta volatilidad?
- **Consenso Técnico**:
  - Para confirmar una ruptura real, el volumen en el mercado continuo visible (*Lit Continuous*) debe incrementarse al menos 1.5x frente a la media de 20 periodos, y el ratio de compras agresivas (*Aggressor Buy Ratio*) debe superar el 60%.
  - Si la ruptura ocurre principalmente en operaciones fuera de libro (*Off-book*) o con bajo volumen agresor, existe una probabilidad superior al 70% de reversión al valor medio (mean reversion).

### Caso 2: Microestructura en Cripto y Forex Institucional (LMAX Insights)
- **Lección Institucional**: En plataformas centralizadas institucionales como LMAX Exchange, no existe el concepto de "Last Look" (rechazo discrecional de cotización por parte de creadores de mercado).
- **Implicación para el Trader**:
  - La ejecución "Firm Liquidity" (liquidez en firme) asegura que el precio mostrado en pantalla es el precio real al que se ejecuta la orden, eliminando el slippage artificial común en brokers retail con modelos B-Book / Market Making.
  - Los picos de volumen en horarios de solapamiento Londres-Nueva York (13:00 - 17:00 UTC) representan las ventanas de menor spread y menor costo total de transacción.
