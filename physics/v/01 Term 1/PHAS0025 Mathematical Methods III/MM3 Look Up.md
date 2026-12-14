---
cssclasses: ["oc-site", "oc-book", "oc-wide"]
tags: ["phys/MM3", "phys/lookup"]
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] [[Modules|Modules]] [[Specification|Spec]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["MM3 Home", "∑ Maths III"], [null, "Look Up"]]})
```
> [!subnav]
> [[MM3 Home|Overview]] [[MM3 Specification|Spec]] [[MM3 Trainers|Trainers]] [[MM3 Sheets|Sheets]] [[MM3 Past Papers|Past Papers]] [[MM3 3D Models|3D]] **Look Up** [[MM3 Files|Files]]

# ∑ Mathematical Methods III: formula sheet

> [!lede]
> Every equation in the module (101), then every definition (140) and derivation (44), week by week.

> [!tip] Tap a row to open it
> Everything is folded so the page stays short. Use **Search** (top bar) to find one thing fast.

## 🧮 Equations
> [!fold]- W01 PDEs and Separation of Variables · 8
> [[MM3 W01 Equations|Open the W01 equations page ›]]
> 
> - **Cartesian Laplacian**: $\nabla^2 = \frac{\partial^2}{\partial x^2} + \frac{\partial^2}{\partial y^2} + \frac{\partial^2}{\partial z^2}$
> - **Wave equation (1D)**: $\frac{\partial^2u}{\partial x^2} = \frac{1}{c^2}\frac{\partial^2u}{\partial t^2}$
> - **Fixed string normal modes**: $u_n = \sin\frac{n\pi x}{L}\left(C_n\cos\frac{n\pi ct}{L} + D_n\sin\frac{n\pi ct}{L}\right)$
> - **Heat equation separated solution**: $T = (A\cos\lambda x + B\sin\lambda x)e^{-\lambda^2t}$
> - **Plane polar Laplace solution**: $F = \sum_n(A_nr^n + B_nr^{-n})(C_n\cos n\theta + D_n\sin n\theta)$
> - **Axisymmetric spherical Laplace solution**: $V = \sum_l\left(A_lr^l + \frac{B_l}{r^{l+1}}\right)P_l(\cos\theta)$
> - **Parallel plate potential**: $V = \frac{V_0z}{L}$
> - **3D diffusion general solution**: $f(\mathbf r, t) = \sum_{\mathbf k}a(\mathbf k)e^{i\mathbf k\cdot\mathbf r - \kappa t},\quad \alpha\kappa = |\mathbf k|^2$

> [!fold]- W02 Series Solutions: Frobenius' Method · 5
> [[MM3 W02 Equations|Open the W02 equations page ›]]
> 
> - **Frobenius ansatz**: $y = \sum_{j=0}^{\infty}a_jx^{j+k}$
> - **Indicial equation (general)**: $k(k-1) + p_0k + q_0 = 0$
> - **Ratio test**: $S = \lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}x\right| < 1$
> - **Recurrence for y'' − y' − 2y = 0**: $a_{j+2} = \frac{a_{j+1}}{j+2} + \frac{2a_j}{(j+1)(j+2)}$
> - **Recurrence for y'' − xy' − y = 0**: $a_{n+2} = \frac{a_n}{n+2}$

> [!fold]- W03 Series Solutions: Singular Points, Fuchs and Hermite · 6
> [[MM3 W03 Equations|Open the W03 equations page ›]]
> 
> - **Regular singular test**: $(x - x_0)p(x),\ (x - x_0)^2q(x)\ \text{analytic at } x_0$
> - **Hermite equation**: $y'' - 2xy' + 2\nu y = 0$
> - **Hermite recurrence**: $a_{n+2} = \frac{2(n - \nu)}{(n+1)(n+2)}a_n$
> - **Hermite polynomials**: $H_0 = 1,\ H_1 = 2x,\ H_2 = 4x^2 - 2,\ H_3 = 8x^3 - 12x$
> - **Reduction of order**: $y_2 = y_1u(x)$
> - **Laguerre termination (hydrogen)**: $E_N = -\frac{1}{2(N+1)^2}\ \text{(atomic units)}$

> [!fold]- W04 Legendre Polynomials · 10
> [[MM3 W04 Equations|Open the W04 equations page ›]]
> 
> - **Legendre equation**: $(1 - x^2)y'' - 2xy' + l(l+1)y = 0$
> - **Legendre recurrence (series)**: $a_{n+2} = \frac{(n - l)(n + l + 1)}{(n+1)(n+2)}a_n$
> - **First Legendre polynomials**: $P_0 = 1,\ P_1 = x,\ P_2 = \tfrac12(3x^2 - 1),\ P_3 = \tfrac12(5x^3 - 3x)$
> - **Rodrigues' formula**: $P_l = \frac{1}{2^ll!}\frac{d^l}{dx^l}(x^2 - 1)^l$
> - **Generating function**: $(1 - 2xt + t^2)^{-1/2} = \sum_lP_l(x)t^l$
> - **Bonnet recurrence**: $(2l + 1)xP_l = (l + 1)P_{l+1} + lP_{l-1}$
> - **Derivative recurrence**: $(2l + 1)P_l = P'_{l+1} - P'_{l-1}$
> - **Orthonormality**: $\int_{-1}^{1}P_lP_m\,dx = \frac{2}{2l + 1}\delta_{lm}$
> - **Legendre coefficients**: $a_l = \frac{2l + 1}{2}\int_{-1}^{1}f(x)P_l(x)\,dx$
> - **Axisymmetric Laplace solution**: $V = \sum_l\left(C_lr^l + \frac{D_l}{r^{l+1}}\right)P_l(\cos\theta)$

> [!fold]- W05 Fourier Series · 7
> [[MM3 W05 Equations|Open the W05 equations page ›]]
> 
> - **Fourier series (period 2π)**: $f = \tfrac12a_0 + \sum_n(a_n\cos nx + b_n\sin nx)$
> - **Cosine coefficient**: $a_n = \frac1\pi\int_{-\pi}^{\pi}f(x)\cos nx\,dx$
> - **Sine coefficient**: $b_n = \frac1\pi\int_{-\pi}^{\pi}f(x)\sin nx\,dx$
> - **Period 2L series**: $f = \tfrac12a_0 + \sum_n\left(a_n\cos\frac{n\pi x}{L} + b_n\sin\frac{n\pi x}{L}\right)$
> - **Complex coefficients**: $c_n = \frac{1}{2\pi}\int_{-\pi}^{\pi}f(x)e^{-inx}\,dx$
> - **Parseval (series)**: $\frac{1}{2\pi}\int_{-\pi}^{\pi}f^2\,dx = \frac{a_0^2}{4} + \frac12\sum(a_n^2 + b_n^2)$
> - **Orthogonality**: $\int_{-\pi}^{\pi}\cos mx\cos nx\,dx = \pi\delta_{mn}$

> [!fold]- W06 Fourier Transforms · 10
> [[MM3 W06 Equations|Open the W06 equations page ›]]
> 
> - **Fourier transform**: $g(k) = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{\infty}f(x)e^{-ikx}\,dx$
> - **Inverse transform**: $f(x) = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{\infty}g(k)e^{ikx}\,dk$
> - **Delta function representation**: $\delta(x) = \frac{1}{2\pi}\int_{-\infty}^{\infty}e^{ikx}\,dk$
> - **Top hat transform**: $\tilde f(k) = \frac{a}{\sqrt{2\pi}}\,\text{sinc}\frac{ka}{2}$
> - **Exponential transform**: $\mathcal F[e^{-|t|}] = \sqrt{\frac2\pi}\frac{1}{1 + \omega^2}$
> - **Shift theorem**: $\mathcal F[f(x - a)] = e^{-ika}g(k)$
> - **Derivative rule**: $\mathcal F[f'] = ik\,g(k)$
> - **Parseval (transforms)**: $\int|f|^2\,dx = \int|g|^2\,dk$
> - **Convolution**: $(f*h)(x) = \int f(u)h(x - u)\,du$
> - **Convolution theorem**: $\mathcal F[f * h] = \sqrt{2\pi}\,\tilde f\,\tilde h$

> [!fold]- W07 Calculus of Variations and Lagrangian Mechanics · 9
> [[MM3 W07 Equations|Open the W07 equations page ›]]
> 
> - **Functional**: $J[y] = \int_a^b f(y, y', x)\,dx$
> - **Euler–Lagrange equation**: $\frac{\partial f}{\partial y} - \frac{d}{dx}\frac{\partial f}{\partial y'} = 0$
> - **Beltrami identity**: $f - y'\frac{\partial f}{\partial y'} = C$
> - **Arc length element**: $ds = \sqrt{1 + y'^2}\,dx$
> - **Catenary**: $y = c\cosh\frac{x - x_0}{c}$
> - **Action**: $S = \int_{t_1}^{t_2}L\,dt$
> - **Lagrangian**: $L = T - V$
> - **Lagrange's equations**: $\frac{d}{dt}\frac{\partial L}{\partial\dot q_i} = \frac{\partial L}{\partial q_i}$
> - **Pendulum equation**: $\ddot\theta = -\frac{g}{l}\sin\theta$

> [!fold]- W08 Lagrangian and Hamiltonian Mechanics · 9
> [[MM3 W08 Equations|Open the W08 equations page ›]]
> 
> - **Canonical momentum**: $p_i = \frac{\partial L}{\partial\dot q_i}$
> - **Hamiltonian**: $H = \sum_i p_i\dot q_i - L$
> - **Hamiltonian = energy**: $H = T + V$
> - **Hamilton's equations**: $\dot q_i = \frac{\partial H}{\partial p_i},\qquad \dot p_i = -\frac{\partial H}{\partial q_i}$
> - **Time dependence**: $\frac{\partial H}{\partial t} = -\frac{\partial L}{\partial t}$
> - **Rate of change of G**: $\frac{dG}{dt} = \frac{\partial G}{\partial t} + \{G, H\}$
> - **Poisson bracket**: $\{F, G\} = \sum_i\left(\frac{\partial F}{\partial q_i}\frac{\partial G}{\partial p_i} - \frac{\partial F}{\partial p_i}\frac{\partial G}{\partial q_i}\right)$
> - **SHO Hamiltonian**: $H = \frac{p^2}{2m} + \tfrac12kx^2$
> - **Pendulum Hamiltonian**: $H = \frac{p_\theta^2}{2ml^2} + mgl(1 - \cos\theta)$

> [!fold]- W09 Special Relativity I: Lorentz Transformation · 20
> [[MM3 W09 Equations|Open the W09 equations page ›]]
> 
> - **Galilean transformation**: $t' = t,\quad x' = x,\quad y' = y,\quad z' = z - vt$
> - **Lorentz factor**: $\gamma = \frac{1}{\sqrt{1 - v^2/c^2}} = \frac{1}{\sqrt{1 - \beta^2}}$
> - **Lorentz transformation (boost along z)**: $ct' = \gamma(ct - \beta z),\qquad z' = \gamma(z - \beta ct),\qquad x' = x,\qquad y' = y$
> - **Lorentz transformation of time**: $t' = \gamma\left(t - \frac{vz}{c^2}\right)$
> - **Inverse Lorentz transformation**: $ct = \gamma(ct' + \beta z'),\qquad z = \gamma(z' + \beta ct')$
> - **Lorentz matrix (boost along z)**: $\Lambda = \begin{pmatrix} \gamma & 0 & 0 & -\gamma\beta \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ -\gamma\beta & 0 & 0 & \gamma \end{pmatrix}$
> - **Metric**: $G = \mathrm{diag}(1, -1, -1, -1)$
> - **Four-vector scalar product**: $V\cdot W = V^{T}GW = V_0W_0 - V_1W_1 - V_2W_2 - V_3W_3$
> - **Length contraction**: $L = \frac{L_0}{\gamma} = L_0\sqrt{1 - v^2/c^2}$
> - **Tilted moving stick**: $L = L_0\left[1 - \frac{v^2}{c^2}\cos^2\theta_0\right]^{1/2},\qquad \tan\theta = \gamma\tan\theta_0$
> - **Time dilation**: $\Delta t = \gamma\,\Delta t_0$
> - **Spacetime interval**: $q^2 = (c\Delta t)^2 - \Delta x^2 - \Delta y^2 - \Delta z^2$
> - **Simultaneity**: $\Delta t' = -\frac{\gamma v\,\Delta z}{c^2}\quad(\Delta t = 0)$
> - **Velocity addition (along the boost)**: $u_z = \frac{u'_z + v}{1 + u'_zv/c^2}$
> - **Velocity transformation (along the boost)**: $u'_z = \frac{u_z - v}{1 - u_zv/c^2}$
> - **Velocity transformation (perpendicular)**: $u'_x = \frac{u_x}{\gamma(1 - u_zv/c^2)}$
> - **Doppler shift of frequency (receding)**: $f = f_0\sqrt{\frac{1 - v/c}{1 + v/c}}$
> - **Doppler shift of wavelength (receding)**: $\lambda = \lambda_0\sqrt{\frac{1 + v/c}{1 - v/c}}$
> - **Transverse Doppler shift**: $f = \frac{f_0}{\gamma}$
> - **Decay law with time dilation**: $N = N_0\,e^{-t/(\gamma\tau_0)}$

> [!fold]- W10 Special Relativity II: Energy and Momentum · 17
> [[MM3 W10 Equations|Open the W10 equations page ›]]
> 
> - **Relativistic momentum**: $\mathbf p = \gamma m\mathbf u$
> - **Total energy**: $E = \gamma mc^2$
> - **Rest energy**: $E_0 = mc^2$
> - **Relativistic kinetic energy**: $K = (\gamma - 1)mc^2$
> - **Energy–momentum relation**: $E^2 = p^2c^2 + m^2c^4$
> - **Speed from energy and momentum**: $\beta = \frac vc = \frac{pc}{E}$
> - **Lorentz factor from energy**: $\gamma = \frac{E}{mc^2}$
> - **Derivative used for kinetic energy**: $\frac{d(\gamma v)}{dt} = \gamma^3\frac{dv}{dt}$
> - **Four-momentum**: $p = \left(\frac Ec,\ p_x,\ p_y,\ p_z\right)$
> - **Magnitude of four-momentum**: $p\cdot p = \frac{E^2}{c^2} - |\mathbf p|^2 = m^2c^2$
> - **Boost of four-momentum (along z)**: $\frac{E'}{c} = \gamma\left(\frac Ec - \beta p_z\right),\qquad p'_z = \gamma\left(p_z - \beta\frac Ec\right)$
> - **Invariant mass of a system**: $M^2c^2 = \left(\sum_i \frac{E_i}{c}\right)^2 - \left|\sum_i \mathbf p_i\right|^2$
> - **Massless particle**: $E = |\mathbf p|c$
> - **Photon energy and momentum**: $E = hf = \frac{hc}{\lambda},\qquad |\mathbf p| = \frac h\lambda$
> - **Energy released from a mass change**: $E = \Delta m\,c^2$
> - **Headlight effect**: $\tan\theta = \frac{1}{\gamma\beta} = \sqrt{\frac{c^2}{v^2} - 1}$
> - **Mass in GeV units**: $m^2 = E^2 - |\mathbf p|^2$

## 🔤 Definitions
> [!fold]- W01 PDEs and Separation of Variables · 16
> [[MM3 W01 Definitions|Open the W01 definitions page ›]]
> 
> - **Partial differential equation**: An equation involving partial derivatives of a function of two or more independent variables.
> - **Order**: The order of the highest derivative in a differential equation.
> - **Degree**: The power of the highest-order derivative once the equation is polynomial in its derivatives; undefined if it isn't.
> - **Linear differential equation**: One in which the unknown and its derivatives appear only to the first power, with coefficients depending only on the independent variables.
> - **Homogeneous linear equation**: A linear equation in which every term contains the unknown function or its derivatives (no source term).
> - **Superposition principle**: Any linear combination of solutions of a linear homogeneous equation is also a solution.
> - **Boundary conditions**: Extra conditions (values at edges or initial values) that fix the arbitrary constants; an nth-order ODE needs n of them.
> - **Separation of variables**: Writing the solution as a product of single-variable functions so the PDE splits into ODEs.
> - **Separable equation**: One where, after substituting a product and dividing, each side depends on a single variable.
> - **Separation constant**: The constant that each single-variable part must equal after separating.
> - **Laplace's equation**: ∇²V = 0, satisfied by the electrostatic potential in a charge-free region (and steady-state temperature).
> - **Wave equation**: ∇²u = (1/c²)∂²u/∂t², describing waves travelling at speed c.
> - **Diffusion equation**: ∇²T = α∂T/∂t, describing heat flow or diffusion.
> - **Normal mode**: A separated solution in which every point oscillates at the same frequency, e.g. sin(nπx/L)cos(nπct/L).
> - **Linearisation**: Approximating a non-linear equation by a linear one in a limit, e.g. sin θ ≈ θ for small angles.
> - **Single-valuedness**: The requirement that a physical solution returns to the same value after θ → θ + 2π, which makes angular separation constants integers.

> [!fold]- W02 Series Solutions: Frobenius' Method · 10
> [[MM3 W02 Definitions|Open the W02 definitions page ›]]
> 
> - **Frobenius series**: y = Σaⱼ$x^{j+k}$ with a₀ ≠ 0, where k (not necessarily an integer) is found from the indicial equation.
> - **Power series solution**: A Frobenius series with k = 0, i.e. a Taylor series Σaₙxⁿ.
> - **Indicial equation**: The equation for k from setting the coefficient of the lowest power to zero (with a₀ ≠ 0); generally k(k − 1) + p₀k + q₀ = 0.
> - **Recurrence relation**: A formula giving later series coefficients in terms of earlier ones, from matching each power of x.
> - **d'Alembert ratio test**: A series Σuₙ converges if lim|uₙ₊₁/uₙ| < 1, diverges if > 1, and the test is inconclusive if = 1.
> - **Radius of convergence**: The largest |x| for which a power series converges.
> - **Terminating series**: A series that stops after a finite number of terms because a coefficient in the recurrence becomes zero, giving a polynomial.
> - **Analytic function**: A function that can be expanded as a convergent Taylor series in a neighbourhood of a point.
> - **Standard form**: y'' + p(x)y' + q(x)y = 0, obtained by dividing through by the coefficient of y''.
> - **Index shifting**: Relabelling a summation index (e.g. j → n − 2) so all sums share the same power of x.

> [!fold]- W03 Series Solutions: Singular Points, Fuchs and Hermite · 10
> [[MM3 W03 Definitions|Open the W03 definitions page ›]]
> 
> - **Ordinary point**: A point where p(x) and q(x) (in standard form) are both analytic; two independent power series exist there.
> - **Regular singular point**: A point where p or q is not analytic but (x − x₀)p and (x − x₀)²q are; at least one Frobenius series exists.
> - **Essential singular point**: A point where (x − x₀)p or (x − x₀)²q is not analytic; no convergent series solution exists about it.
> - **Fuchs' theorem**: A convergent Frobenius series about x₀ exists if and only if (x − x₀)p and (x − x₀)²q are analytic there; ordinary points give two, regular singular points at least one.
> - **Logarithmic second solution**: A second solution of the form s₁ ln x + s₂, which can arise when the indicial roots are equal or differ by an integer.
> - **Reduction of order**: Finding a second solution as y₂ = y₁u(x), which turns the ODE into a first-order equation for u'.
> - **Hermite equation**: y'' − 2xy' + 2νy = 0.
> - **Hermite polynomials**: The polynomial solutions Hₙ of Hermite's equation when ν = n: 1, 2x, 4x² − 2, 8x³ − 12x, …
> - **Laguerre equation**: x y'' + (1 − x)y' + ny = 0 (and associated forms), whose polynomial solutions appear in the hydrogen radial functions.
> - **Parity**: Whether a function is even (f(−x) = f(x)) or odd (f(−x) = −f(x)); Hₙ has parity (−1)ⁿ.

> [!fold]- W04 Legendre Polynomials · 11
> [[MM3 W04 Definitions|Open the W04 definitions page ›]]
> 
> - **Legendre's equation**: (1 − x²)y'' − 2xy' + l(l + 1)y = 0, with x = cos θ, from the angular part of Laplace's equation with axial symmetry.
> - **Legendre polynomial**: The polynomial solution $P_{l}$(x) of Legendre's equation for integer l, normalised so $P_{l}$(1) = 1.
> - **Rodrigues' formula**: $P_{l}$(x) = (1/($2^{l}$l!)) $d^{l}$/$dx^{l}$ (x² − 1)${}^{l}$.
> - **Generating function (Legendre)**: (1 − 2xt + t²)${}^{-1/2}$ = $\Sigma P_{l}$(x)$t^{l}$.
> - **Bonnet recurrence relation**: (2l + 1)$xP_{l}$ = (l + 1)$P_{l+1}$ + $lP_{l-1}$.
> - **Orthogonality of Legendre polynomials**: $\int _{-1}^{1}$ $P_{l}$ $P_{m}$ dx = 0 for l ≠ m.
> - **Normalisation of Legendre polynomials**: $\int _{-1}^{1}$ $P_{l}$² dx = 2/(2l + 1).
> - **Legendre series**: An expansion f(x) = $\Sigma a_{l}$ $P_{l}$(x) on [−1, 1], with $a_{l}$ = ((2l + 1)/2)$\int fP_{l}$ dx.
> - **Multipole expansion**: Writing a potential as a sum of terms (1/$r^{l+1}$)$P_{l}$(cos θ): monopole (l = 0), dipole (l = 1), quadrupole (l = 2), …
> - **Associated Legendre functions**: $P_{l}^{m}$(x) = (1 − x²)${}^{m/2}$ $d^{m}$ $P_{l}$/$dx^{m}$, solving Legendre's equation with an extra −m²/(1 − x²) term.
> - **Axial (cylindrical) symmetry**: No dependence on the azimuthal angle φ, so the Laplace solution needs only $P_{l}$(cos θ).

> [!fold]- W05 Fourier Series · 12
> [[MM3 W05 Definitions|Open the W05 definitions page ›]]
> 
> - **Fourier series**: An expansion of a periodic function as ½a₀ + Σ(aₙ cos nx + bₙ sin nx).
> - **Fourier coefficients**: aₙ = (1/π)∫f cos nx dx and bₙ = (1/π)∫f sin nx dx over one period (2π).
> - **Orthogonality of sines and cosines**: Over a full period, ∫ of a product of two different harmonics (or of a sine with a cosine) is zero.
> - **Scalar product of functions**: ⟨f, g⟩ = ∫f g dx over the interval, the function analogue of a dot product.
> - **Dirichlet conditions**: Sufficient conditions for a Fourier series to converge: periodic, single-valued, finitely many finite discontinuities and extrema per period, and absolutely integrable.
> - **Gibbs phenomenon**: The ~9% overshoot of a truncated Fourier series next to a discontinuity, which doesn't go away as more terms are added.
> - **Even function**: f(−x) = f(x); its Fourier series has only cosines.
> - **Odd function**: f(−x) = −f(x); its Fourier series has only sines.
> - **Half-range expansion**: Extending a function defined on [0, L] as even or odd to get a pure cosine or pure sine series.
> - **Complex Fourier series**: f = Σcₙ$e^{inx}$, with cₙ = (1/2π)$\int fe^{-inx}$dx.
> - **Parseval's identity (series)**: The mean of |f|² over a period equals (a₀/2)² + ½Σ(aₙ² + bₙ²) = Σ|cₙ|².
> - **Fundamental and harmonics**: The n = 1 term is the fundamental; higher n are harmonics at n times the frequency.

> [!fold]- W06 Fourier Transforms · 13
> [[MM3 W06 Definitions|Open the W06 definitions page ›]]
> 
> - **Fourier transform**: g(k) = (1/√2π)∫f(x)$e^{-ikx}$dx, which breaks a non-periodic function into a continuous spread of wave numbers.
> - **Inverse Fourier transform**: f(x) = (1/√2π)∫g(k)$e^{ikx}$dk, rebuilding the function from its transform.
> - **Fourier cosine transform**: For even f: g(k) = √(2/π)$\int ₀^{\infty }$ f cos kx dx.
> - **Dirac delta function**: δ(x − a): zero except at a, unit area, and ∫f(x)δ(x − a)dx = f(a).
> - **Sifting property**: ∫f(x)δ(x − a)dx = f(a).
> - **Integral representation of the delta function**: δ(x) = (1/2π)$\int e^{ikx}$dk.
> - **Sinc function**: sinc u = sin u/u, the transform shape of a top hat.
> - **Parseval's theorem (transforms)**: ∫|f(x)|²dx = ∫|g(k)|²dk.
> - **Convolution**: (f * h)(x) = ∫f(u)h(x − u)du, smearing one function with another.
> - **Convolution theorem**: The transform of a convolution is √2π times the product of the transforms (in the 1/√2π convention).
> - **Deconvolution**: Recovering a true signal from a measured one by dividing out the instrument's transform.
> - **Bandwidth theorem**: Δx Δk ≳ 1 (or Δt Δω ≳ 1): narrow in one domain means wide in the other.
> - **Dummy variable**: An integration variable that can be renamed without changing the result.

> [!fold]- W07 Calculus of Variations and Lagrangian Mechanics · 12
> [[MM3 W07 Definitions|Open the W07 definitions page ›]]
> 
> - **Functional**: A rule that takes a whole function y(x) and returns a number, e.g. J[y] = ∫f(y, y', x)dx.
> - **Stationary path**: The y(x) for which a small change δy changes J by zero to first order.
> - **Euler–Lagrange equation**: ∂f/∂y − (d/dx)(∂f/∂y') = 0, the condition for J to be stationary.
> - **Beltrami identity**: If f has no explicit x, then f − y'∂f/∂y' = constant (a first integral of Euler–Lagrange).
> - **Fixed end points**: Boundary conditions y(a), y(b) given, so the variation δy vanishes at both ends.
> - **Catenary**: The cosh curve y = c cosh((x − x₀)/c), the shape of a hanging chain and the profile of a minimum-area soap film.
> - **Action**: S = ∫L dt along a path in time.
> - **Principle of least (stationary) action**: The real motion between two fixed times makes S stationary (Hamilton's principle).
> - **Lagrangian**: L = T − V, kinetic minus potential energy.
> - **Generalised coordinates**: Any set of independent coordinates $q_{i}$ (angles, lengths, …) that fix the configuration.
> - **Degrees of freedom**: The number of independent generalised coordinates needed.
> - **Lagrange's equations**: (d/dt)(∂L/$\partial \dot{q}_{i}$) = ∂L/$\partial q_{i}$, one for each generalised coordinate.

> [!fold]- W08 Lagrangian and Hamiltonian Mechanics · 8
> [[MM3 W08 Definitions|Open the W08 definitions page ›]]
> 
> - **Canonical momentum**: $p_{i}$ = ∂L/$\partial \dot{q}_{i}$, the momentum conjugate to the coordinate $q_{i}$.
> - **Hamiltonian**: H = $\Sigma p_{i}$ $\dot{q}_{i}$ − L, written as a function of $q_{i}$, $p_{i}$ and t.
> - **Hamilton's equations**: $\dot{q}_{i}$ = ∂H/$\partial p_{i}$ and $\dot{p}_{i}$ = −∂H/$\partial q_{i}$: two first-order equations per coordinate.
> - **Cyclic (ignorable) coordinate**: A coordinate that does not appear in L (or H); its canonical momentum is conserved.
> - **Constant of the motion**: A quantity that does not change in time along the real motion.
> - **Poisson bracket**: {F, G} = Σ(∂F/$\partial q_{i}$ ∂G/$\partial p_{i}$ − ∂F/$\partial p_{i}$ ∂G/$\partial q_{i}$).
> - **Phase space**: The space of all ($q_{i}$, $p_{i}$); the state of the system is one point in it.
> - **Total time derivative term**: Adding dφ(q, t)/dt to L leaves the equations of motion unchanged.

> [!fold]- W09 Special Relativity I: Lorentz Transformation · 28
> [[MM3 W09 Definitions|Open the W09 definitions page ›]]
> 
> - **Luminiferous aether**: The physical medium that 19th-century physics assumed light waves must oscillate in. No experiment has ever detected it.
> - **Michelson–Morley experiment**: An interferometer with two perpendicular arms, rotated to look for a fringe shift caused by the Earth's motion through the aether. It finds no shift.
> - **Inertial system**: A system of coordinates such that all isolated bodies move with uniform velocity in it.
> - **Inertial observer**: An observer for whom all isolated bodies move with uniform velocity; an observer at rest in an inertial system.
> - **Einstein's first postulate**: The laws of physics have the same form in all inertial systems.
> - **Einstein's second postulate**: The velocity of light in empty space is a universal constant, the same for all observers.
> - **Event**: Something that happens at a particular point in space at a particular time, specified by (t, x, y, z).
> - **Galilean transformation**: The pre-Einstein relation between inertial frames: t′ = t, x′ = x, y′ = y, z′ = z − vt.
> - **Lorentz transformation**: The linear transformation between inertial frames that keeps the speed of light the same: ct′ = γ(ct − βz), z′ = γ(z − βct), x′ = x, y′ = y.
> - **Lorentz factor**: γ = 1/√(1 − v²/c²). It is always at least 1 and tends to 1 at low speed.
> - **Beta (β)**: The speed as a fraction of the speed of light, β = v/c.
> - **Boost**: A change from one inertial frame to another moving at constant velocity relative to it.
> - **Four-vector**: An object which transforms via the Lorentz matrices when boosted between inertial frames.
> - **Metric**: The matrix that sits in the middle of a scalar product and encodes the geometry. For special relativity G = diag(1, −1, −1, −1).
> - **Minkowski space-time**: Flat space-time with three space dimensions and one time dimension, described by the metric diag(1, −1, −1, −1).
> - **Lorentz invariant**: A quantity with the same value in every inertial frame, for example the scalar product of two four-vectors.
> - **Rest length**: The length of an object measured in the frame in which it is at rest.
> - **Length contraction**: A moving object is measured to be shorter along its direction of motion: L = L₀/γ.
> - **Proper time**: The time measured in the rest frame of the clock or object itself.
> - **Time dilation**: A moving clock is measured to run slow: Δt = γΔt₀.
> - **Relativity of simultaneity**: Two events that are simultaneous for one inertial observer are in general not simultaneous for another.
> - **Spacetime interval**: q² = (cΔt)² − Δx² − Δy² − Δz² between two events. It is the same in all inertial frames.
> - **Time-like interval**: q² > 0. A signal slower than light can connect the events, their time order is the same in every frame, and there is a frame where they are at the same place.
> - **Space-like interval**: q² < 0. Nothing can travel between the events, their time order depends on the frame, and there is a frame where they are simultaneous.
> - **Light-like interval**: q² = 0. Only something travelling at the speed of light can connect the events.
> - **Relativistic Doppler effect**: The change in observed frequency and wavelength of light due to relative motion of source and observer, including time dilation.
> - **Red shift**: The lowering of frequency (lengthening of wavelength) of light from a receding source.
> - **Transverse Doppler effect**: The frequency shift f = f₀/γ for a source moving perpendicular to the line of sight. It comes from time dilation alone.

> [!fold]- W10 Special Relativity II: Energy and Momentum · 20
> [[MM3 W10 Definitions|Open the W10 definitions page ›]]
> 
> - **Rest mass**: The mass m of a body measured in its own rest frame. It is the same in every inertial frame.
> - **Relativistic momentum**: p = γmu, where m is the rest mass and u the velocity. It is the Newtonian momentum defined with the body's proper time.
> - **Total energy**: E = γmc². It includes the rest energy and the kinetic energy.
> - **Rest energy**: The energy mc² that a body has in its rest frame simply because it has mass.
> - **Relativistic kinetic energy**: K = (γ − 1)mc², the difference between the total energy and the rest energy.
> - **Mass–energy equivalence**: Energy and mass are the same thing apart from a factor of c². Any form of energy has an equivalent inertial mass.
> - **Atomic mass unit**: u, defined so that a ¹²C atom has mass exactly 12 u. 1 u = 1.66 × 10⁻²⁷ kg.
> - **Energy–momentum relation**: E² = p²c² + m²c⁴, linking total energy, momentum and rest mass.
> - **Four-momentum**: The energy-momentum four-vector (E/c, $p_{x}$, $p_{y}$, $p_{z}$). It transforms under boosts in the same way as (ct, x, y, z).
> - **Invariant mass**: The magnitude of a four-momentum (or of a sum of four-momenta), divided by c. It is the same in every inertial frame.
> - **Conserved quantity**: A quantity whose total does not change in time in a given frame, for example each component of four-momentum.
> - **Invariant quantity**: A quantity with the same value in every inertial frame, for example the magnitude of a four-vector. Conserved and invariant are not the same thing.
> - **Massless particle**: A particle with m = 0. It has E = |p|c and must travel at the speed of light.
> - **Photon**: The massless particle of light, with E = hf = hc/λ and |p| = h/λ.
> - **Electronvolt**: The kinetic energy gained by an electron accelerated through a potential difference of 1 volt. 1 eV = 1.6 × 10⁻¹⁹ J, 1 GeV = 10⁹ eV.
> - **GeV/c**: A unit of momentum: the momentum for which pc equals 1 GeV.
> - **GeV/c²**: A unit of mass: the mass for which mc² equals 1 GeV.
> - **Relativistic kinematics**: Solving collisions and decays using conservation of four-momentum together with the invariance of its magnitude.
> - **Headlight effect**: Radiation that is isotropic in the source's rest frame is concentrated into the forward direction when the source is boosted.
> - **Isotropic**: The same in all directions.

## 🧩 Derivations
> [!fold]- W01 PDEs and Separation of Variables · 4
> [[MM3 W01 Derivations|Open the W01 derivations page ›]]
> 
> - **Separating the heat equation**: $T = (A\cos\lambda x + B\sin\lambda x)e^{-\lambda^2t}$
> - **Normal modes of a fixed string**: $u_n = \sin\frac{n\pi x}{L}(C_n\cos\omega_nt + D_n\sin\omega_nt),\ \omega_n = \frac{n\pi c}{L}$
> - **Plane polar Laplace**: $F = \sum_n(A_nr^n + B_nr^{-n})(C_n\cos n\theta + D_n\sin n\theta)$
> - **Radial part of spherical Laplace**: $R = Ar^l + \frac{B}{r^{l+1}}$

> [!fold]- W02 Series Solutions: Frobenius' Method · 3
> [[MM3 W02 Derivations|Open the W02 derivations page ›]]
> 
> - **Indicial equation and recurrence for y'' − y' − 2y = 0**: $a_{j+2} = \frac{a_{j+1}}{j+2} + \frac{2a_j}{(j+1)(j+2)}$
> - **Power series for y'' − xy' − y = 0**: $y = \sum\frac{x^{2n}}{2^nn!} = e^{x^2/2}$
> - **Ratio test for a terminating-type recurrence**: $\text{converges for all } x;\ \text{terminates at } n = m \text{ if } b = m$

> [!fold]- W03 Series Solutions: Singular Points, Fuchs and Hermite · 2
> [[MM3 W03 Derivations|Open the W03 derivations page ›]]
> 
> - **Hermite recurrence and quantisation**: $a_{n+2} = \frac{2(n-\nu)}{(n+1)(n+2)}a_n$
> - **Second solution of 4x²y'' + y = 0**: $y_2 = \sqrt x\ln x$

> [!fold]- W04 Legendre Polynomials · 4
> [[MM3 W04 Derivations|Open the W04 derivations page ›]]
> 
> - **Orthogonality of Legendre polynomials**: $\int_{-1}^{1}P_lP_m\,dx = 0\ (l\ne m)$
> - **Normalisation from the generating function**: $\int_{-1}^{1}P_l^2\,dx = \frac{2}{2l+1}$
> - **Why l must be an integer**: $l = 0, 1, 2, \ldots$
> - **Potential outside a sphere at V₀ cos 2θ**: $V = -\frac{V_0a}{3r} + \frac{4V_0a^3}{3r^3}P_2(\cos\theta)$

> [!fold]- W05 Fourier Series · 4
> [[MM3 W05 Derivations|Open the W05 derivations page ›]]
> 
> - **Fourier coefficients from orthogonality**: $a_m = \frac1\pi\int_{-\pi}^{\pi}f\cos mx\,dx$
> - **Fourier series of x**: $x = 2\sum\frac{(-1)^{n+1}}{n}\sin nx$
> - **Leibniz series π/4**: $\sum_{m=0}^{\infty}\frac{(-1)^m}{2m+1} = \frac\pi4$
> - **Basel-type sums from x²**: $\sum\frac{1}{n^4} = \frac{\pi^4}{90}$

> [!fold]- W06 Fourier Transforms · 4
> [[MM3 W06 Derivations|Open the W06 derivations page ›]]
> 
> - **Transform of a top hat**: $g = \frac{a}{\sqrt{2\pi}}\,\text{sinc}\frac{ka}{2}$
> - **Transform of $e^{-\vert x\vert }$**: $g = \sqrt{\frac2\pi}\frac{1}{1+k^2}$
> - **Parseval's theorem**: $\int|f|^2dx = \int|g|^2dk$
> - **Convolution theorem**: $\mathcal F[f*h] = \sqrt{2\pi}\tilde f\tilde h$

> [!fold]- W07 Calculus of Variations and Lagrangian Mechanics · 5
> [[MM3 W07 Derivations|Open the W07 derivations page ›]]
> 
> - **Euler–Lagrange equation**: $\frac{\partial f}{\partial y} - \frac{d}{dx}\frac{\partial f}{\partial y'} = 0$
> - **Beltrami identity**: $f - y'\frac{\partial f}{\partial y'} = C$
> - **Shortest path in a plane**: $y = mx + c$
> - **Soap film between two rings**: $y = c\cosh\frac{x - x_0}{c}$
> - **Simple pendulum from the Lagrangian**: $\ddot\theta = -\frac{g}{l}\sin\theta$

> [!fold]- W08 Lagrangian and Hamiltonian Mechanics · 3
> [[MM3 W08 Derivations|Open the W08 derivations page ›]]
> 
> - **Hamilton's equations**: $\dot q_i = \frac{\partial H}{\partial p_i},\ \dot p_i = -\frac{\partial H}{\partial q_i}$
> - **SHO the Hamiltonian way**: $\ddot x = -\frac{k}{m}x$
> - **Conserved momentum from a cyclic coordinate**: $\dot p_i = 0$

> [!fold]- W09 Special Relativity I: Lorentz Transformation · 8
> [[MM3 W09 Derivations|Open the W09 derivations page ›]]
> 
> - **Galilean transformation contradicts postulate 2**: $c' = c - v \neq c$
> - **The Lorentz transformation**: $t' = \gamma\left(t - \frac{vz}{c^2}\right),\quad z' = \gamma(z - vt)$
> - **Invariance of (ct)² − x² − y² − z²**: $(ct')^2 - x'^2 - y'^2 - z'^2 = (ct)^2 - x^2 - y^2 - z^2$
> - **Length contraction**: $L = \frac{L_0}{\gamma}$
> - **Time dilation**: $\Delta t = \gamma\,\Delta t_0$
> - **Addition of velocities**: $u'_z = \frac{u_z - v}{1 - u_zv/c^2}$
> - **Relativistic Doppler shift**: $f = f_0\sqrt{\frac{1 - v/c}{1 + v/c}}$
> - **Tilted stick: contracted and rotated**: $\tan\theta = \gamma\tan\theta_0$

> [!fold]- W10 Special Relativity II: Energy and Momentum · 7
> [[MM3 W10 Derivations|Open the W10 derivations page ›]]
> 
> - **Relativistic momentum**: $\mathbf p = \gamma m\mathbf u$
> - **Relativistic kinetic energy**: $K = (\gamma - 1)mc^2$
> - **Low-speed limit of the kinetic energy**: $K \approx \tfrac12mv^2$
> - **Energy–momentum relation**: $E^2 = p^2c^2 + m^2c^4$
> - **Energy and momentum form a four-vector**: $p\cdot p = m^2c^2$
> - **Massless particles travel at c**: $E = |\mathbf p|c,\quad v = c$
> - **Headlight effect**: $\tan\theta = \frac{1}{\gamma\beta}$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
