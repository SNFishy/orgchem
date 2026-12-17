---
cssclasses: ["oc-page", "oc-site", "oc-book"]
tags: ["phys/QP", "phys/QP/S06"]
module: "QP"
lecture: 6
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S06"]]})
```
> [!tabs]
> **Notes** [[QP S06 Slides|Slides]] [[QP S06 Definitions|Defs]] [[QP S06 Equations|Eqns]] [[QP S06 Derivations|Derivs]] [[QP S06 Flashcards|Cards]] [[QP S06 Questions|Questions]] [[QP S05 - Periodic Potentials and Band Structure|◀ S05]] [[QP S07 - Angular Momentum|S07 ▶]]

# S06 · Postulates of QM (Part II)

> [!lede]
> **Sources:** [[QP PS Week 6 - Solutions.pdf|QP PS Week 6 - Solutions]] · [[QP PS Week 6 - Questions.pdf|QP PS Week 6 - Questions]] · [[QP Section 6 - Postulates of QM (Part II).pdf|QP Section 6 - Postulates of QM (Part II)]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 6, "page": "notes"})
```
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {"mod": "QP", "lec": 6, "strip": true, "word": "section"})
```
> [!summary] In one line
> Eigenfunctions of a Hermitian operator are orthonormal and complete, so any state is a sum of them with |cₙ|² the measurement probabilities (Postulate 4); commuting operators share eigenfunctions and can be measured together; Postulate 5 says Ψ evolves by the TDSE (stationary states just pick up $e^{-iEₙt/\hbar }$); and first-order perturbation theory shifts energies by ⟨φₙ|Ĥ'|φₙ⟩.

## 1. Orthogonality and orthonormality

> [!definition] Orthogonality
> Eigenfunctions of a Hermitian operator with **different** eigenvalues are orthogonal:
> $$\int\phi_n^*\phi_m\,d\tau = 0\qquad(n\ne m)\tag{6.1}$$

**Proof.** Hermitian means $\int\phi_n^*\hat Q\phi_m\,d\tau = \int\phi_m(\hat Q\phi_n)^*\,d\tau$.
- LHS $= q_m\int\phi_n^*\phi_m\,d\tau$.
- RHS $= q_n^*\int\phi_m\phi_n^*\,d\tau = q_n\int\phi_n^*\phi_m\,d\tau$ (eigenvalues are real).
- So $(q_m-q_n)\int\phi_n^*\phi_m\,d\tau = 0$, and for $q_n\ne q_m$ the integral vanishes.

If they are also normalised they are **orthonormal**:
$$\int\phi_n^*\phi_m\,d\tau = \delta_{nm}\tag{6.2}$$

> [!example] Infinite square well ($-a\le x\le a$)
> $\phi_n = \frac{1}{\sqrt a}\cos\frac{n\pi x}{2a}$ ($n$ odd), $\phi_n = \frac{1}{\sqrt a}\sin\frac{n\pi x}{2a}$ ($n$ even).
> Use $2\cos A\cos B = \cos(A-B)+\cos(A+B)$ (and the sin versions): for $n\ne m$ you integrate whole numbers of cosine periods between $\pm a$, giving 0. Odd × even products are odd functions, so they also integrate to 0. Together with normalisation, the eigenfunctions are orthonormal.

## 2. Complete sets

The eigenfunctions of a Hermitian operator form a **complete set**: any well-behaved function with the same boundary conditions can be written as
$$\psi = \sum_n a_n\phi_n\tag{6.3}$$
$$a_n = \int\phi_n^*\psi\,d\tau\qquad(\phi_n\ \text{orthonormal})\tag{6.4}$$

**Why 6.4 works:** $\int\phi_n^*\psi\,d\tau = \sum_m a_m\int\phi_n^*\phi_m\,d\tau = \sum_m a_m\delta_{nm} = a_n$.

> [!tip] Link to Maths Methods
> For the infinite square well, 6.3 and 6.4 are exactly a **Fourier series** for $\psi$. See MM3 - Week 6.

> [!example] Expanding a triangle-shaped $\psi$ in the well
> $\psi$ is even, so only the cosine ($n$ odd) terms appear. Working out 6.4 gives $a_1 = 0.9927$, $a_3 = 0.1103$, $a_5 = 0.0397$, ... The first term already captures most of the shape, and adding more terms sharpens the corner at $x=0$.

## 3. Postulate 4: probabilities

Normalising $\psi = \sum a_n\phi_n$:
$$\int\psi^*\psi\,d\tau = \sum_n\sum_m a_n^*a_m\int\phi_n^*\phi_m\,d\tau = \sum_n|a_n|^2 = 1$$

> [!important] Postulate 4
> Measuring the observable $\hat Q$ on a system in state $\psi$ gives the eigenvalue $q_m$ with probability $|a_m|^2$, where $a_m = \int\phi_m^*\psi\,d\tau$.
> - If the system is definitely in $\phi_n$, the result is definitely $q_n$.
> - "Probability" means the fraction of times a result appears over many measurements on identically prepared systems (an *ensemble*).

## 4. Expectation values

The average of many repeated measurements on identical systems:
$$\langle\hat Q\rangle = \int\psi^*\hat Q\psi\,d\tau\tag{6.5}$$
Expanding $\psi$ in eigenfunctions:
$$\langle\hat Q\rangle = \sum_n|a_n|^2q_n$$
which is exactly "each result times its probability".

### Hermitian operators again
A measured average must be real, $\langle\hat Q\rangle = \langle\hat Q\rangle^*$, so
$$\int\psi^*\hat Q\psi\,d\tau = \int\psi(\hat Q\psi)^*\,d\tau\tag{6.6}$$
which is the Hermitian condition with $f=g=\psi$. (Exercise: show it implies the general form by trying $\psi = f+g$ and $\psi = f+ig$.)

> [!example] Ground state of the well, $\psi = \frac{1}{\sqrt a}\cos\frac{\pi x}{2a}$
> - $\langle\hat X\rangle = \frac1a\int_{-a}^a x\cos^2\frac{\pi x}{2a}\,dx = 0$ (odd integrand).
> - $\langle\hat P_x\rangle = \frac1a\int_{-a}^a\cos\frac{\pi x}{2a}\left(-i\hbar\frac{d}{dx}\right)\cos\frac{\pi x}{2a}\,dx = 0$ (integrand $\cos\sin$ is odd).
> - $\langle\hat X^2\rangle = \frac{1}{2a}\int_{-a}^a x^2\left(1+\cos\frac{\pi x}{a}\right)dx = a^2\left(\frac13-\frac{2}{\pi^2}\right)$ (use $\cos^2u = \frac{1+\cos2u}{2}$ and integrate by parts twice).

## 5. Commutators and compatibility

$$[\hat A,\hat B]\equiv\hat A\hat B-\hat B\hat A\tag{6.7}$$
- $[\hat A,\hat A] = 0$ and $[\hat A,\hat B] = -[\hat B,\hat A]$.
- Operators **commute** if $[\hat A,\hat B]=0$, i.e. the order doesn't matter.

> [!example] $\hat P_x$ and $\hat X$ don't commute
> $[\hat P_x,\hat X]\psi = -i\hbar\frac{\partial(x\psi)}{\partial x} + i\hbar x\frac{\partial\psi}{\partial x} = -i\hbar\psi - i\hbar x\psi' + i\hbar x\psi' = -i\hbar\psi$
> So $[\hat P_x,\hat X] = -i\hbar$. But $[\hat P_y,\hat X] = 0$: different directions commute.

$$[\hat P_i,\hat X_j] = -i\hbar\,\delta_{ij},\qquad [\hat X_i,\hat X_j] = [\hat P_i,\hat P_j] = 0$$

> [!definition] Compatible observables
> Two observables are **compatible** if their operators have a common set of eigenfunctions. Measuring one puts the system in a shared eigenfunction, so a following measurement of the other has a certain result.

**Compatible ⟹ commute.** With $\hat Q\phi_n = q_n\phi_n$, $\hat R\phi_n = r_n\phi_n$ and $\psi = \sum a_n\phi_n$:
$$[\hat Q,\hat R]\psi = \sum a_n(r_nq_n - q_nr_n)\phi_n = 0$$

**Commute ⟹ compatible** (non-degenerate case). $\hat Q(\hat R\phi_n) = \hat R\hat Q\phi_n = q_n(\hat R\phi_n)$, so $\hat R\phi_n$ is an eigenfunction of $\hat Q$ with eigenvalue $q_n$. Without degeneracy it must be a multiple of $\phi_n$: $\hat R\phi_n = r_n\phi_n$.

### Degeneracy
> [!definition] Degenerate eigenfunctions
> Two or more eigenfunctions with the **same** eigenvalue. Any linear combination of them is also an eigenfunction with that eigenvalue: $\hat Q(c_1\phi_1+c_2\phi_2) = q(c_1\phi_1+c_2\phi_2)$.

> [!example] Free particle
> $\hat H = -\frac{\hbar^2}{2m}\frac{d^2}{dx^2}$ has eigenfunctions $e^{ikx}$ and $e^{-ikx}$, both with $E = \frac{\hbar^2k^2}{2m}$: degenerate. They are also eigenfunctions of $\hat P_x$ with *different* eigenvalues $\pm\hbar k$, so measuring momentum picks out one of them. $\cos kx$ is an energy eigenfunction but not a momentum one.

## 6. Postulate 5: time evolution

> [!important] Postulate 5
> Between measurements, the state evolves according to the time-dependent Schrödinger equation
> $$i\hbar\frac{\partial\Psi}{\partial t} = \hat H\Psi$$

### Stationary states
If $\hat H$ doesn't depend on time, try $\Psi(x,t) = \phi(x)T(t)$ and divide by $\phi T$:
$$\frac{i\hbar}{T}\frac{dT}{dt} = \frac{\hat H\phi}{\phi} = E\ \Rightarrow\ T(t) = e^{-iEt/\hbar},\quad \hat H\phi = E\phi$$
$$\Psi_n(x,t) = \phi_n(x)\,e^{-iE_nt/\hbar}$$
$|\Psi_n|^2 = |\phi_n|^2$ doesn't change in time, and nor does any expectation value: these are **stationary states**.

### Procedure for finding $\Psi(x,t)$
1. Solve the TISE for the energy eigenfunctions $\phi_n$ and energies $E_n$.
2. Expand the starting state: $\Psi(x,0) = \sum a_n\phi_n$, with $a_n = \int\phi_n^*\Psi(x,0)\,dx$.
3. Attach each time factor:
$$\Psi(x,t) = \sum_n a_n\phi_n(x)\,e^{-iE_nt/\hbar}$$
A superposition of different energies is **not** stationary: cross terms oscillate at $(E_n-E_m)/\hbar$, so $|\Psi|^2$ "sloshes" around.

### Rate of change of an expectation value
$$\frac{d\langle\hat Q\rangle}{dt} = \frac{i}{\hbar}\langle[\hat H,\hat Q]\rangle + \left\langle\frac{\partial\hat Q}{\partial t}\right\rangle$$
- If $\hat Q$ commutes with $\hat H$ (and has no explicit time dependence), $\langle\hat Q\rangle$ is **conserved**.
- With $\hat Q = \hat X$ and $\hat P_x$ this gives Ehrenfest's theorem: $\frac{d\langle x\rangle}{dt} = \frac{\langle p\rangle}{m}$, $\frac{d\langle p\rangle}{dt} = -\left\langle\frac{dV}{dx}\right\rangle$ (classical mechanics on average).

## 7. Introduction to perturbation theory

Use it when $\hat H = \hat H_0 + \lambda\hat H'$, where $\hat H_0$ is solved exactly ($\hat H_0\phi_n^{(0)} = E_n^{(0)}\phi_n^{(0)}$) and $\lambda\hat H'$ is a small extra piece. ($\lambda$ is a bookkeeping parameter set to 1 at the end.)

Expand:
$$E_n = E_n^{(0)}+\lambda E_n^{(1)}+\lambda^2E_n^{(2)}+\dots,\qquad \phi_n = \phi_n^{(0)}+\lambda\phi_n^{(1)}+\dots$$
Put into $\hat H\phi_n = E_n\phi_n$ and collect powers of $\lambda$:
- $\lambda^0$: $\hat H_0\phi_n^{(0)} = E_n^{(0)}\phi_n^{(0)}$ (the known problem).
- $\lambda^1$: $\hat H_0\phi_n^{(1)} + \hat H'\phi_n^{(0)} = E_n^{(0)}\phi_n^{(1)} + E_n^{(1)}\phi_n^{(0)}$.

Multiply the $\lambda^1$ equation by $\phi_n^{(0)*}$ and integrate. The $\phi_n^{(1)}$ terms cancel because $\hat H_0$ is Hermitian, leaving

> [!important] First-order energy shift
> $$E_n^{(1)} = \int\phi_n^{(0)*}\hat H'\phi_n^{(0)}\,d\tau$$
> The first correction is just the expectation value of the perturbation in the unperturbed state.

> [!example] Typical use
> A small tilt or bump added to the infinite square well: work out $\int\phi_n^*\hat H'\phi_n\,dx$ with the known $\phi_n$. If $\hat H'$ is odd and $\phi_n$ has definite parity, $E_n^{(1)} = 0$.

> [!check] Can you…
> - prove that eigenfunctions with different eigenvalues are orthogonal?
> - expand a state in eigenfunctions and find aₙ = ∫φₙ*ψ dτ?
> - use |aₙ|² as probabilities and compute ⟨Q⟩ both ways?
> - show [X̂, $\hat{P}_{x}$] = iħ and explain compatibility and degeneracy?
> - find Ψ(x, t) from Ψ(x, 0) for a time-independent Hamiltonian?
> - calculate a first-order perturbation energy shift?

## 🚦 Rate this section
> [!lede]
> Tap red, yellow or green for each topic. It feeds the [[QP Specification|Quantum specification]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/spec", {"mod": "QP", "lec": 6})
```

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
