# Program konversi dari

### FLOWCHART
```mermaid

flowchart LR

A@{ shape: circle, label: "Mulai"}
B@{ shape: lean-l, label: "celcius"}
C@{ shape: rect, label: "kelvin = celcius + 273.15"}
D@{ shape: rect, label: "fahreinheit = (celcius * 9/5) + 32"}
E@{ shape: rect, label: "reaumur = celcius * 4/5"}
F@{ shape: lean-l, label: "kelvin"}
G@{ shape: lean-l, label: "fahreiheit"}
H@{ shape: lean-l, label: "reaumur"}
I@{ shape: dbl-circ, label: "Selesai"}

A-->B
B-->C
C-->D
D-->E
E-->F
F-->G
G-->H
H-->I
```
