# Program konversi dari

### FLOWCHART
```mermaid

flowchart LR

A@{ shape: circle, label: "Mulai"}
B@{ shape: lean-l, label: "Angka"}
C@{ shape: lean-l, label: "Suhu"}
D@{ shape: diam, label: Suhu === "kelvin"}
TD@{ shape: lean-l, label: rumus.kelvin + " " + "kelvin"}
E@{ shape: diam, label: Suhu === "reaumur"}
TE@{ shape: lean-l, label: rumus.reaumur + " " + "reaumur"}
F@{ shape: diam, label: Suhu === "fahrenheit"}
TF@{ shape: lean-l, label: rumus.fahrenheit + " " + "fahrenheit"}
G@{ shape: lean-l, label: "Suhu tidak ada"}
H@{ shape: dbl-circ, label: "Selesai"}

A-->B-->C-->D
D--TRUE-->TD
D--FALSE-->E
E--TRUE-->TE
E--FALSE-->F
F--TRUE-->TF
F--FALSE-->G
G-->H
TD-->H
TE-->H
TF-->H
```
