---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/MM3", "phys/MM3/W04"]
module: "MM3"
lecture: 4
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["MM3 Home", "∑ Maths III"], [null, "W04"]]})
```
> [!tabs]
> **Notes** [[MM3 W04 Slides|Slides]] [[MM3 W04 Definitions|Defs]] [[MM3 W04 Equations|Eqns]] [[MM3 W04 Derivations|Derivs]] [[MM3 W04 Flashcards|Cards]] [[MM3 W04 Questions|Questions]] [[MM3 W03 - Series Solutions Singular Points, Fuchs and Hermite|◀ W03]] [[MM3 W05 - Fourier Series|W05 ▶]]

# W04 · Legendre Polynomials

> [!lede]
> **Sources:** [[MM3 Ch3 - Legendre Polynomials.pdf|MM3 Ch3 - Legendre Polynomials]] · [[MM3 Lecture 4 (W4) - Written Examples.pdf|MM3 Lecture 4 (W4) - Written Examples]] · [[MM3 PS Legendre - Answers.pdf|MM3 PS Legendre - Answers]] · [[MM3 PS Legendre - Questions.pdf|MM3 PS Legendre - Questions]] · [[MM3 Lecture 4 (W4) - Slides.pdf|MM3 Lecture 4 (W4) - Slides]] · [[MM3 Video 09 - Legendre (lecturer notes).pdf|MM3 Video 09 - Legendre (lecturer notes)]] · [[MM3 Video 10 - Legendre (lecturer notes).pdf|MM3 Video 10 - Legendre (lecturer notes)]] · [[MM3 Video 11 - Legendre (lecturer notes).pdf|MM3 Video 11 - Legendre (lecturer notes)]] · [[MM3 Video 12 - Legendre (lecturer notes).pdf|MM3 Video 12 - Legendre (lecturer notes)]] · [[MM3 Video 13 - Legendre (lecturer notes).pdf|MM3 Video 13 - Legendre (lecturer notes)]] · [[MM3 Video 14 - Legendre (lecturer notes).pdf|MM3 Video 14 - Legendre (lecturer notes)]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "MM3", "lec": 4, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "MM3", "lec": 4, "strip": true, "word": "week"})
```
> [!summary] In one line
> Separating Laplace's equation in spherical polars with axial symmetry gives Legendre's equation; demanding finite solutions at cos θ = ±1 forces l to be an integer and the series to terminate in the Legendre polynomials $P_{l}$(x), which are orthogonal on [−1, 1] ($\int P_{l}$ $P_{m}$ = $2\delta _{lm}$/(2l + 1)), come from Rodrigues' formula or the generating function (1 − 2xt + t²)${}^{-1/2}$, and let you expand any boundary condition as $\Sigma a_{l}$ $P_{l}$.

## 1. Where Legendre's equation comes from
- Laplace in spherical polars with no φ dependence: V = R(r)Θ(θ).
- Radial part: R = $Ar^{l}$ + B/$r^{l+1}$. Angular part, with **x = cos θ**:
$$(1 - x^2)y'' - 2xy' + l(l+1)y = 0\qquad\Big(\text{i.e. }\frac{d}{dx}\big[(1 - x^2)y'\big] + l(l+1)y = 0\Big)$$
- x = 0 is an **ordinary point** (power series); x = ±1 are **regular singular points**.

## 2. Series solution and termination
- y = Σaₙxⁿ gives
$$a_{n+2} = \frac{n(n+1) - l(l+1)}{(n+1)(n+2)}a_n = \frac{(n - l)(n + l + 1)}{(n+1)(n+2)}a_n$$
- Ratio → 1, so the series converges for |x| < 1 but **diverges at x = ±1** (θ = 0, π: the z-axis!). Physics needs finite V there.
- So the series must **terminate**: **l = 0, 1, 2…** Then one of the even/odd series is a polynomial of degree l; drop the other.
- Normalised so $**P_{l}$(1) = 1**:
| l | $P_{l}$(x) |
|---|---|
| 0 | 1 |
| 1 | x |
| 2 | ½(3x² − 1) |
| 3 | ½(5x³ − 3x) |
| 4 | ⅛(35x⁴ − 30x² + 3) |
- **Parity**: $P_{l}$(−x) = (−1)${}^{l}$ $P_{l}$(x). $P_{l}$ has l zeros in (−1, 1). $P_{l}$(1) = 1, $P_{l}$(−1) = (−1)${}^{l}$.

## 3. Rodrigues' formula
$$P_l(x) = \frac{1}{2^ll!}\frac{d^l}{dx^l}(x^2 - 1)^l$$

## 4. Generating function
$$g(x, t) = (1 - 2xt + t^2)^{-1/2} = \sum_{l=0}^{\infty}P_l(x)t^l,\quad |t| < 1$$
- Expand in t to read off P₀ = 1, P₁ = x, P₂ = ½(3x² − 1).
- **Physics**: the potential of a charge at distance d on the z-axis is (Q/4πε₀r)Σ(d/r)${}^{l}$ $P_{l}$(cos θ) for r > d (the **multipole expansion**). A dipole (±Q at ±d) keeps only odd l; far away the l = 1 term gives V ≈ Qd cos θ/(2πε₀r²) and a force ∝ 1/r³.

## 5. Recurrence relations
$$(2l + 1)xP_l = (l + 1)P_{l+1} + lP_{l-1}$$
$$(2l + 1)P_l = P'_{l+1} - P'_{l-1}$$
- Use them to build higher $P_{l}$ and to evaluate integrals like $\int P_{l+1}$ $xP_{l}$ dx = 2(l + 1)/((2l + 1)(2l + 3)) and $\int P'_{l+1}$ $P_{l}$ dx = 2.

## 6. Orthogonality and normalisation
$$\int_{-1}^{1}P_l(x)P_m(x)\,dx = \frac{2}{2l + 1}\delta_{lm}$$
- **Orthogonality proof**: write Legendre's equation for $P_{l}$ and $P_{m}$, multiply crosswise, subtract, integrate by parts: the (1 − x²) factor kills boundary terms, leaving [m(m + 1) − l(l + 1)]$\int P_{l}$ $P_{m}$ = 0.
- **Normalisation**: integrate g² over x: ∫(1 − 2xt + t²)${}^{-1}$ dx = (1/t)ln((1 + t)/(1 − t)) = $2\Sigma t^{2l}$/(2l + 1); compare with $\Sigma t^{2l}$ $\int P_{l}$² dx.

## 7. Legendre series (expanding functions)
$$f(x) = \sum_la_lP_l(x),\qquad a_l = \frac{2l + 1}{2}\int_{-1}^{1}f(x)P_l(x)\,dx$$
- For a **polynomial**, just match powers (a degree-n polynomial needs only P₀…Pₙ). E.g. 3x² − x + 2 = 3P₀ − P₁ + 2P₂.
- Example: f = 0 for x < 0, x for x > 0: a₀ = ¼, a₁ = ½, a₂ = 5/16.

## 8. Boundary-value problems on spheres
$$V(r, \theta) = \sum_l\left(C_lr^l + \frac{D_l}{r^{l+1}}\right)P_l(\cos\theta)$$
- **Outside** a sphere: $C_{l}$ = 0 (V finite at ∞). **Inside**: $D_{l}$ = 0 (finite at r = 0).
- Write the surface condition as a polynomial in cos θ, expand in $P_{l}$, match term by term.
- Example: V(a, θ) = V₀ cos 2θ = V₀(2cos²θ − 1) = V₀(−⅓P₀ + 4⁄3P₂), so outside V = −V₀a/(3r) + (4V₀a³/3r³)P₂(cos θ).

## 9. Associated Legendre functions (preview)
- With φ dependence $e^{im\varphi }$, the θ equation gains −m²/(1 − x²): solutions $**P_{l}^{m}$(x) = (1 − x²)${}^{m/2}$ $d^{m}$ $P_{l}$/$dx^{m}$**, |m| ≤ l. Together with $e^{im\varphi }$ they make the **spherical harmonics** $Y_{l}^{m}$.

> [!check] Can you…
> - derive Legendre's equation from Laplace in spherical polars?
> - get the recurrence and explain why l must be an integer?
> - generate $P_{l}$ from Rodrigues' formula, the generating function or the recurrence?
> - prove orthogonality and find the normalisation 2/(2l + 1)?
> - expand a function in Legendre polynomials and solve a sphere boundary-value problem?

## 🚦 Rate this week
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[MM3 Specification|Maths III specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "MM3", "lec": 4})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
