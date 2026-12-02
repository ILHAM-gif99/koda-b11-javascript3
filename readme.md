# Program konversi dari

### FLOWCHART
```mermaid

flowchart LR

A@{ shape: circle, label: "Mulai"}
B@{ shape: lean-l, label: "celcius"}
C@{ shape: rect, label: "kelvin = celcius + 273.15"}
D@{ shape: lean-l, label: "kelvin"}
E@{ shape: rect, label: "fahreinheit = (celcius * 9/5) + 32"}
F@{ shape: lean-l, label: "fahreiheit"}
G@{ shape: rect, label: "reaumur = celcius * 4/5"}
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
