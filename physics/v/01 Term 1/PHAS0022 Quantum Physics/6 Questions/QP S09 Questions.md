---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
tags: ["phys/QP", "phys/QP/S09"]
module: "QP"
lecture: 9
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "S09"]]})
```
> [!tabs]
> [[QP S09 - Electron Spin and Total Angular Momentum|Notes]] [[QP S09 Slides|Slides]] [[QP S09 Definitions|Defs]] [[QP S09 Equations|Eqns]] [[QP S09 Derivations|Derivs]] [[QP S09 Flashcards|Cards]] **Questions** [[QP S08 Questions|◀ S08]] [[QP S10 Questions|S10 ▶]]

# S09 · Questions

> [!lede]
> 14 exam-style questions and 11 true/false checks for Electron Spin and Total Angular Momentum. Practise them interactively in the [[QP Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "QP", "lec": 9, "page": "qs"})
```
> [!question] Q1 · 3 marks · QP Section 9
> Define the Bohr magneton and give the relation between the orbital magnetic moment and $\vec L$. Why the minus sign?
>
> > [!success]- Mark scheme
> > $\mu_B = e\hbar/2m_e$ [1]; $\vec\mu = -(\mu_B/\hbar)\vec L$ [1]. The electron's charge is negative, so its magnetic moment points opposite to its angular momentum [1].

> [!question] Q2 · 5 marks · QP Section 9
> Treating the electron as a classical current loop, derive $\vec\mu = -(\mu_B/\hbar)\vec L$.
>
> > [!success]- Mark scheme
> > Current $I = -ev/2\pi r$ [1]. $\mu = IA = -evr/2$ [2]. Write as $-(e/2m_e)(m_e vr) = -(e/2m_e)L$ [1], then $\mu_B = e\hbar/2m_e$ gives $\mu = -(\mu_B/\hbar)L$ [1].

> [!question] Q3 · 6 marks · QP Section 9
> A hydrogen atom is placed in a uniform field $\vec B = B_z\hat z$. Ignoring spin, show the states $\psi_{nlm}$ remain energy eigenstates and find the new energies.
>
> > [!success]- Mark scheme
> > $\hat H = \hat H^{(0)} + (\mu_B/\hbar)B_z\hat L_z$ [2]. $\psi_{nlm}$ is an eigenfunction of both $\hat H^{(0)}$ (eigenvalue $E_n^{(0)}$) and $\hat L_z$ (eigenvalue $m\hbar$) [2], so $\hat H\psi_{nlm} = (E_n^{(0)} + m\mu_B B_z)\psi_{nlm}$ [2].

> [!question] Q4 · 3 marks · QP Section 9
> Calculate the Zeeman splitting $\mu_B B$ in eV for a field of 1.0 T. ($\mu_B = 9.274\times10^{-24}\ \text{J T}^{-1}$)
>
> > [!success]- Mark scheme
> > $\Delta E = \mu_B B = 9.274\times10^{-24}$ J [1] $= 9.274\times10^{-24}/1.602\times10^{-19} = 5.79\times10^{-5}$ eV [2].

> [!question] Q5 · 5 marks · QP Section 9 Example 9.1
> Ignoring spin, what happens to the n = 2 level of hydrogen in a magnetic field $B_z$?
>
> > [!success]- Mark scheme
> > n = 2 has $l = 0$ ($m = 0$) and $l = 1$ ($m = -1, 0, 1$) [2]. Energy shift is $m\mu_B B_z$ [1], so the $m = \pm1$ states move by $\pm\mu_B B_z$ and the two $m = 0$ states stay put [1]: the level splits into three (normal Zeeman effect) [1].

> [!question] Q6 · 6 marks · QP PS Week 9 Q2 (my answer)
> In a Stern–Gerlach experiment a beam of silver atoms in an s-state passes through an inhomogeneous magnetic field. What feature of the result showed the electron has intrinsic angular momentum? What value of s does it imply? State your assumptions.
>
> > [!success]- Mark scheme
> > (my answer) The beam split into **two** components deflected in opposite directions [1]. An s-state has $l = 0$, so the orbital moment is zero and no deflection is expected; orbital angular momentum in general gives an odd number ($2l+1$) of beams, never two [2]. So there is another angular momentum with $2s+1 = 2$ orientations, giving $s = \tfrac12$, $m_s = \pm\tfrac12$ [2]. Assumptions: the atom's moment comes from a single unpaired electron (closed shells and the nucleus contribute nothing), spin obeys the same rules as orbital angular momentum ($m_s$ runs from $-s$ to $s$ in unit steps), and the force is $\mu_z\,\partial B/\partial z$ [1].

> [!question] Q7 · 3 marks · QP Section 9
> Why does the Stern–Gerlach experiment need an inhomogeneous field?
>
> > [!success]- Mark scheme
> > A uniform field only shifts the energy; it exerts no net force on a dipole [1]. Force $F = \mu_z\,\partial B/\partial z$ needs a field gradient [1], so atoms with different $\mu_z$ are deflected by different amounts [1].

> [!question] Q8 · 4 marks · QP Section 9
> Write down the eigenvalue equations for $\hat S^2$ and $\hat S_z$ and give the values for an electron.
>
> > [!success]- Mark scheme
> > $\hat S^2\chi = s(s+1)\hbar^2\chi$, $\hat S_z\chi = m_s\hbar\chi$ [2]. With $s = \tfrac12$: $S^2 = \tfrac34\hbar^2$ and $S_z = \pm\tfrac12\hbar$ [2].

> [!question] Q9 · 3 marks · QP Section 9
> What is the spin g-factor, what value does it take for the electron, and why does that matter?
>
> > [!success]- Mark scheme
> > $g_s$ is the number in $\vec\mu_s = -g_s(\mu_B/\hbar)\vec S$ [1]. $g_s = 2$ [1]: Dirac's theory predicts this for a structureless particle, so it confirms the electron is fundamental (the proton has 5.6 and the neutron −3.8 because they are made of quarks) [1].

> [!question] Q10 · 4 marks · QP Section 9 Example 9.2
> Including spin, into how many levels does the 1s state of hydrogen split in a field B, and by how much?
>
> > [!success]- Mark scheme
> > $l = 0$, $m_l = 0$, $m_s = \pm\tfrac12$ [1]. $\Delta E = (m_l + 2m_s)\mu_B B = \pm\mu_B B$ [2]. Two levels, separated by $2\mu_B B$ [1].

> [!question] Q11 · 5 marks · QP Section 9 Example 9.3
> Find the allowed j and $m_{j}$ for (a) the 1s state and (b) the 2p state of hydrogen.
>
> > [!success]- Mark scheme
> > (a) $l = 0$: $j = \tfrac12$, $m_j = \pm\tfrac12$ [2]. (b) $l = 1$: $j = \tfrac12$ with $m_j = \pm\tfrac12$, and $j = \tfrac32$ with $m_j = \pm\tfrac12, \pm\tfrac32$ [3].

> [!question] Q12 · 4 marks · QP Section 9
> What are the possible values of j for a 3d electron, and how many states ($m_{j}$ values) are there in total?
>
> > [!success]- Mark scheme
> > $l = 2$, $s = \tfrac12$: $j = \tfrac32$ or $\tfrac52$ [2]. Number of states = $4 + 6 = 10$ [1], matching $(2l+1)(2s+1) = 5\times2$ [1].

> [!question] Q13 · 12 marks · QP PS Week 9 Q3 (my answer)
> An atom in a field $\vec B = B_z\hat z$ has $\hat H = \hat H^{(0)} + \dfrac{\mu_B B}{\hbar}(\hat L_z + g_s\hat S_z)$. (a) Explain the origin of the terms. (b) Give the eigenfunctions of $\hat H$ in terms of the field-free hydrogen eigenfunctions, with justification. (c) For a 3p state, how many eigenvalues are there? (d) What are the values of j and $m_{j}$?
>
> > [!success]- Mark scheme
> > (my answer) (a) $\hat H^{(0)}$ is the field-free atom (kinetic + Coulomb energy). The $\hat L_z$ term is the energy $-\vec\mu_L\cdot\vec B$ of the orbital magnetic moment; the $g_s\hat S_z$ term is the same for the spin magnetic moment, with $g_s = 2$ [3]. (b) $\psi = R_{nl}Y_{l m_l}\chi_{s m_s}$: these are eigenfunctions of $\hat H^{(0)}$, of $\hat L_z$ ($m_l\hbar$) and of $\hat S_z$ ($m_s\hbar$), and all three commute, so they are eigenfunctions of $\hat H$ with $E = E_n^{(0)} + (m_l + 2m_s)\mu_B B$ [3]. (c) 3p: $m_l = -1, 0, 1$ and $m_s = \pm\tfrac12$ give $m_l + 2m_s = -2, -1, 0, 0, 1, 2$: six states but **five** distinct eigenvalues (the value 0 occurs twice) [3]. (d) $l = 1$, $s = \tfrac12$: $j = \tfrac12$ ($m_j = \pm\tfrac12$) and $j = \tfrac32$ ($m_j = \pm\tfrac12, \pm\tfrac32$) [3].

> [!question] Q14 · 14 marks · QP PS Week 9 Q1 (my answer)
> Tritium (Z = 1) with its electron in the ground state β-decays suddenly to He⁺ (Z = 2). In atomic units: (a) what is the He⁺ ground-state energy? (b) Write the normalised 1s wavefunctions before and after. (c) Write the old state as an expansion in the new eigenfunctions and give the formula for the coefficients. (d) Calculate $a_{100}$ using $\int_0^\infty r^p e^{-\alpha r}dr = p!/\alpha^{p+1}$. (e) Show the probability of finding He⁺ in its ground state is about 0.702.
>
> > [!success]- Mark scheme
> > (my answer) (a) $E = -Z^2/2n^2 = -2$ hartree ($-54.4$ eV) [2]. (b) $\psi_H = \pi^{-1/2}e^{-r}$; $\psi_{He^+} = (8/\pi)^{1/2}e^{-2r}$ [3]. (c) $\psi_H = \sum_{nlm}a_{nlm}\psi^{He^+}_{nlm}$ with $a_{nlm} = \int\psi^{He^+ *}_{nlm}\psi_H\,d\tau$ [3]. (d) $a_{100} = 4\pi\cdot\dfrac{\sqrt8}{\pi}\int_0^\infty r^2e^{-3r}dr = 4\sqrt8\cdot\dfrac{2}{27} = \dfrac{16\sqrt2}{27} = 0.838$ [4]. (e) $P = |a_{100}|^2 = 512/729 = 0.702$ [2].

## True or false?
- The orbital magnetic moment of an electron points opposite to its orbital angular momentum. → **True**. The electron's charge is negative: μ = −($\mu _{B}$/ħ)L.
- A uniform magnetic field deflects a beam of neutral atoms with magnetic moments. → **False**. A uniform field only shifts energies; a force needs a field gradient.
- Orbital angular momentum alone always predicts an odd number of Stern–Gerlach beams. → **True**. There are 2l + 1 values of $m_{l}$, and 2l + 1 is odd for integer l.
- Silver atoms in an s-state are undeflected in a Stern–Gerlach apparatus. → **False**. They split into two beams because of the electron's spin.
- The electron has spin because it is literally rotating about its own axis. → **False**. Spin is an intrinsic property with no classical picture.
- For the electron s = ½ and $m_{s}$ = ±½. → **True**. Two beams means 2s + 1 = 2.
- The spin g-factor of the electron is 1. → **False**. $g_{s}$ = 2; it is the orbital g-factor that is 1.
- The spin functions χ do not depend on r, θ or φ. → **True**. Spin is a purely internal degree of freedom.
- A 2p electron can have j = 1/2 or j = 3/2. → **True**. j = l ± ½ with l = 1.
- Including spin, the 1s level of hydrogen is unaffected by a magnetic field. → **False**. It splits into two levels at ±$\mu _{B}$ B.
- The normal Zeeman shift is $m_{l}$ $\mu _{B}$ B. → **True**. $\psi _{nlm}$ is an eigenfunction of $L_{z}$ with eigenvalue $m_{l}$ ħ.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
