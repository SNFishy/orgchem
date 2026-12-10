---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 5
page: "source"
title: "5 Stereochemistry at Tetrahedral Centers"
pdf_pages: [153, 188]
tags: ["oc/ch05", "oc/source"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 5"]]})
```

> [!tabs]
> **Source** [[05 Simple Notes|Simple]] [[05 Mechanisms|Mechanisms]] [[05 Flashcards|Flashcards]] [[05 Practice Questions|Questions]] [[05 Exam Paper|Paper]] [[05 Definitions|Defs]] [[05 Equations|Eqns]] [[04 Source Notes|◀ 4]] [[06 Source Notes|6 ▶]]

# 5 · Stereochemistry at Tetrahedral Centers

> [!lede]
> The book's own text for chapter 5, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 5, strip: true})
```

> [!hero] Chapter 5 · Source Notes
> Faithful notes of *Organic Chemistry* (OpenStax, McMurry, 10th ed.), PDF pages 153–188. Figures are crops of the book pages. Text © Rice University, CC BY-NC-SA 4.0.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 5, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 5})
```

## Contents
[[#5.1 Enantiomers and the Tetrahedral Carbon|5.1]] · [[#5.2 The Reason for Handedness in Molecules: Chirality|5.2]] · [[#5.3 Optical Activity|5.3]] · [[#5.4 Pasteur’s Discovery of Enantiomers|5.4]] · [[#5.5 Sequence Rules for Specifying Configuration|5.5]] · [[#5.6 Diastereomers|5.6]] · [[#5.7 Meso Compounds|5.7]] · [[#5.8 Racemic Mixtures and the Resolution of Enantiomers|5.8]] · [[#5.9 A Review of Isomerism|5.9]] · [[#5.10 Chirality at Nitrogen, Phosphorus, and Sulfur|5.10]] · [[#5.11 Prochirality|5.11]] · [[#5.12 Chirality in Nature and Chiral Environments|5.12]] · [[#Chemistry Matters|Chemistry Matters]] · [[#Key Terms|Key Terms]] · [[#Summary|Summary]]

> [!data] Data used in this chapter
> [[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T2.1 Atomic masses, sizes and abundances]]

## Introduction

> [!sec]- Read the introduction
> > [!figure] FIGURE 5.1
> > ![[ch05-003.webp|720]]
> > Like the mountain whose image is reflected in a lake, many organic molecules also have mirror-image counterparts. (credit: modification of work “Crystal Lake sunrise reflection” by Sandy Horvath-Dori/Wikimedia Commons, CC BY 2.0)
>
> #### CHAPTER CONTENTS
>
> ![[ch05-001.webp|318]]
>
> ![[ch05-002.webp|135]]
>
> understanding organic and biological chemistry. The subject can be a bit complex at first, but the material covered in this chapter nevertheless forms the basis for much of the remainder of the book.
>
> Are you right-handed or left-handed? You may not spend much time thinking about it, but handedness plays a surprisingly large role in your daily activities. Many musical instruments, such as oboes and clarinets, have a handedness to them; the last available softball glove always fits the wrong hand. The reason for these difficulties is that our hands aren’t identical; rather, they’re mirror images. When you hold a left hand up to a mirror, the image you see looks like a right hand. Try it.
>
> ![[ch05-005.webp|171]]
>
> Handedness is also important in organic and biological chemistry, where it arises primarily as a consequence of the tetrahedral stereochemistry of sp<sup>3</sup>-hybridized carbon atoms. Many drugs and almost all the molecules in our bodies—amino acids, carbohydrates, nucleic acids, and many more—have a handedness. Furthermore, molecular handedness enables the precise interactions between enzymes and their substrates that are involved in the hundreds of thousands of chemical reactions on which life is based.


## 5.1 Enantiomers and the Tetrahedral Carbon

> [!sec]- Read 5.1
> What causes molecular handedness? Look at generalized molecules of the type CH<sub>3</sub>X, CH<sub>2</sub>XY, and CHXYZ shown in **FIGURE 5.2**. On the left are three molecules, and on the right are their images reflected in a mirror. The CH<sub>3</sub>X and CH<sub>2</sub>XY molecules are identical to their mirror images and thus are not handed. If you make a molecular model of each molecule and its mirror image, you find that you can superimpose one on the other so that all atoms coincide. The CHXYZ molecule, by contrast, is not identical to its mirror image. You can’t superimpose a model of this molecule on a model of its mirror image for the same reason that you can’t superimpose a left hand on a right hand: they simply aren’t the same.
>
> > [!figure] FIGURE 5.2
> > ![[ch05-004.webp|303]]
> > Tetrahedral carbon atoms and their mirror images. Molecules of the type CH3X and CH2XY are identical to their mirror images, but a molecule of the type CHXYZ is not. A CHXYZ molecule is related to its mirror image in the same way a right hand is related to a left hand.
>
> A molecule that is not identical to its mirror image is a kind of stereoisomer (**Section 4.2**) called an **enantiomer** (e-**nan**-tee-oh-mer, from the Greek enantio, meaning “opposite”). Enantiomers are related to each other as a right hand is related to a left hand and result whenever a tetrahedral carbon is bonded to four different substituents (one need not be H). For example, lactic acid (2-hydroxypropanoic acid) exists as a pair of enantiomers because there are four different groups (−H, −OH, −CH<sub>3</sub>, −CO<sub>2</sub>H) bonded to the central carbon atom. The enantiomers are called (+)-lactic acid and (−)-lactic acid. Both are found in sour milk, but only the (+) enantiomer occurs in muscle tissue.
>
> ![[ch05-008.webp|521]]
>
> No matter how hard you try, you can’t superimpose a molecule of (+)-lactic acid on a molecule of (−)-lactic acid. If any two groups match up, say −H and −CO<sub>2</sub>H, the remaining two groups don’t match (**FIGURE 5.3**).
>
> > [!figure] FIGURE 5.3
> > ![[ch05-007.webp|511]]
> > Attempts at superimposing the mirror-image forms of lactic acid. (a) When the −H and −OH substituents match up, the −CO2H and −CH3 substituents don’t; (b) when −CO2H and −CH3 match up, −H and −OH don’t. Regardless of how the molecules are oriented, they aren’t identical.


## 5.2 The Reason for Handedness in Molecules: Chirality

> [!sec]- Read 5.2
> A molecule that is not identical to its mirror image is said to be **chiral** (**ky**-ral, from the Greek cheir, meaning “hand”). You can’t take a chiral molecule and its enantiomer and place one on the other so that all atoms coincide.
>
> How can you predict whether a given molecule is or is not chiral? A molecule is not chiral if it has a plane of symmetry. A plane of symmetry is a plane that cuts through the middle of a molecule (or any object) in such a way that one half of the molecule or object is a mirror image of the other half. A coffee mug, for example, has a plane of symmetry. If you were to cut the coffee mug in half from top to bottom, one half would be a mirror image of the other half. A hand, however, does not have a plane of symmetry. One “half” of a hand is not a mirror image of the other half (**FIGURE 5.4**).
>
> > [!figure] FIGURE 5.4
> > ![[ch05-006.webp|220]]
> > The meaning of symmetry plane. (a) An object like the coffee mug has a symmetry plane cutting through it so that right and left halves are mirror images. (b) An object like a hand has no symmetry plane; the right “half” of a hand is not a mirror image of the left half.
>
> A molecule that has a plane of symmetry in any conformation must be identical to its mirror image and must be nonchiral, or **achiral**. Thus, propanoic acid, CH<sub>3</sub>CH<sub>2</sub>CO<sub>2</sub>H, has a plane of symmetry when lined up as shown in **FIGURE 5.5** and is achiral, while lactic acid, CH<sub>3</sub>CH(OH)CO<sub>2</sub>H, has no plane of symmetry in any conformation and is chiral.
>
> > [!figure] FIGURE 5.5
> > ![[ch05-010.webp|437]]
> > The achiral propanoic acid molecule versus the chiral lactic acid molecule. Propanoic acid has a plane of symmetry that makes one side of the molecule a mirror image of the other. Lactic acid has no such symmetry plane.
>
> The most common, although not the only, cause of chirality in organic molecules is the presence of a tetrahedral carbon atom bonded to four different groups—for example, the central carbon atom in lactic acid. Such carbons are referred to as **chirality centers**, although other terms such as stereocenter, asymmetric center, and stereogenic center have also been used. Note that chirality is a property of the entire molecule, whereas a chirality center is the cause of chirality.
>
> Detecting a chirality center in a complex molecule takes practice because it’s not always immediately apparent whether four different groups are bonded to a given carbon. The differences don’t necessarily appear right next to the chirality center. For example, 5-bromodecane is a chiral molecule because four different groups are bonded to C5, the chirality center (marked with an asterisk). A butyl substituent is similar to a pentyl substituent, but it isn’t identical. The difference isn’t apparent until looking four carbon atoms away from the chirality center, but there’s still a difference.
>
> ![[ch05-009.webp|356]]
>
> As other possible examples, look at methylcyclohexane and 2-methylcyclohexanone. Methylcyclohexane is achiral because no carbon atom in the molecule is bonded to four different groups. You can immediately eliminate all −CH<sub>2</sub>− carbons and the −CH<sub>3</sub> carbon from consideration, but what about C1 on the ring? The C1 carbon atom is bonded to a −CH<sub>3</sub> group, to an −H atom, and to C2 and C6 of the ring. Carbons 2 and 6 are equivalent, however, as are carbons 3 and 5. Thus, the C6–C5–C4 “substituent” is equivalent to the C2–C3–C4 substituent, and methylcyclohexane is achiral. Another way of reaching the same conclusion is to realize that methylcyclohexane has a symmetry plane, which passes through the methyl group and through C1 and C4 of the ring.
>
> The situation is different for 2-methylcyclohexanone. 2-Methylcyclohexanone has no symmetry plane and is chiral because its C2 is bonded to four different groups: a −CH<sub>3</sub> group, an −H atom, a −COCH<sub>2</sub>− ring bond (C1), and a −CH<sub>2</sub>CH<sub>2</sub>− ring bond (C3).
>
> ![[ch05-011.webp|511]]
>
> Several more examples of chiral molecules are shown below. Check for yourself that the labeled carbons are chirality centers. You might note that carbons in −CH<sub>2</sub>−, −CH<sub>3</sub>,
>
> ,
>
> , and
>
> groups can’t be chirality centers. (Why not?)
>
> ![[ch05-012.webp|348]]
>
> ![[ch05-014.webp|39]]
>
> > [!worked] Worked Example 5.1: Drawing the Three-Dimensional Structure of a Chiral Molecule
> > Draw the structure of a chiral alcohol.
> >
> > **Strategy**
> >
> > An alcohol is a compound that contains the −OH functional group. To make an alcohol chiral, we need to have four different groups bonded to a single carbon atom, say −H, −OH, −CH<sub>3</sub>, and −CH<sub>2</sub>CH<sub>3</sub>.
> >
> > **Solution**
> >
> > ![[ch05-013.webp|176]]
> >
>
> > [!question]- Problem 5-1
> > Which of the following objects are chiral?
> > **(a)** Soda can  **(b)** Screwdriver  **(c)** Screw  **(d)** Shoe
> >
> > > [!book]- Book answer
> > > Chiral: screw, shoe
>
> > [!question]- Problem 5-2
> > Which of the following molecules are chiral? Identify the chirality center(s) in each.
> > **(a)**
> > ![[ch05-020.webp|520]]
> > **(b)**
> > ![[ch05-019.webp|520]]
> > **(c)**
> > ![[ch05-018.webp|520]]
> >
> > > [!book]- Book answer
> > > **(a)**
> > > ![[answers-090.webp|520]]
> > > **(b)**
> > > ![[answers-089.webp|520]]
> > > **(c)**
> > > ![[answers-088.webp|520]]
>
> > [!question]- Problem 5-3
> > Alanine, an amino acid found in proteins, is chiral. Draw the two enantiomers of alanine using the standard convention of solid, wedged, and dashed lines.
> > ![[ch05-017.webp|520]]
> >
> > > [!book]- Book answer
> > > ![[answers-087.webp|520]]
>
> > [!question]- Problem 5-4
> > Identify the chirality centers in the following molecules (gray = H, black = C, red = O, green = Cl, yellow-green = F):
> > **(a)**
> > ![[ch05-016.webp|520]]
> > **(b)**
> > ![[ch05-015.webp|520]]
> >
> > > [!book]- Book answer
> > > **(a)**
> > > ![[answers-086.webp|520]]
> > > **(b)**
> > > ![[answers-085.webp|520]]


## 5.3 Optical Activity

> [!sec]- Read 5.3
> The study of chirality originated in the early 19th century during investigations by the French physicist Jean-Baptiste Biot into the nature of plane-polarized light. A beam of ordinary light consists of electromagnetic waves that oscillate in an infinite number of planes at right angles to its direction of travel. When a beam of ordinary light passes through a device called a polarizer, however, only the light waves oscillating in a single plane pass through and the light is said to be plane-polarized. Light waves in all other planes are blocked out.
>
> Biot made the remarkable observation that when a beam of plane-polarized light passes through a solution of certain organic molecules, such as sugar or camphor, the plane of polarization is rotated through an angle, α. Not all organic substances exhibit this property, but those that do are said to be **optically active**.
>
> The angle of rotation can be measured with an instrument called a polarimeter, represented in **FIGURE 5.6**. A solution of optically active organic molecules is placed in a sample tube, plane-polarized light is passed through the tube, and rotation of the polarization plane occurs. The light then goes through a second polarizer called the analyzer. By rotating the analyzer until the light passes through it, we can find the new plane of polarization and can tell to what extent rotation has occurred.
>
> > [!figure] FIGURE 5.6
> > ![[ch05-021.webp|441]]
> > Schematic representation of a polarimeter. Plane-polarized light passes through a solution of optically active molecules, which rotate the plane of polarization.
>
> In addition to determining the extent of rotation, we can also find the direction. From the vantage point of the observer looking directly at the analyzer, some optically active molecules rotate polarized light to the left (counterclockwise) and are said to be **levorotatory**, whereas others rotate polarized light to the right (clockwise) and are said to be **dextrorotatory**. By convention, rotation to the left is given a minus sign (−) and rotation to the right is given a plus sign (+). (−)-Morphine, for example, is levorotatory, and (+)-sucrose is dextrorotatory.
>
> The extent of rotation observed in a polarimetry experiment depends on the number of optically active molecules encountered by the light beam. This number, in turn, depends on sample concentration and sample pathlength. If the concentration of the sample is doubled, the observed rotation doubles. If the concentration is kept constant but the length of the sample tube is doubled, the observed rotation doubles. It also happens that the angle of rotation depends on the wavelength of the light used.
>
> To express optical rotations in a meaningful way so that comparisons can be made, we have to choose standard conditions. The **specific rotation, [ α ]**<sub>D</sub>, of a compound is defined as the observed rotation when light of 589.6 nanometer (nm; 1 nm = 10<sup>−9</sup> m) wavelength is used with a sample pathlength l of 1 decimeter (dm; 1 dm = 10 cm) and a sample concentration c of 1 g/cm<sup>3</sup>. (Light of 589.6 nm, the so-called sodium D line, is the yellow light emitted from common sodium street lamps.)
>
> ![[ch05-023.webp|369]]
>
> When optical rotations are expressed in this standard way, the specific rotation, [α]<sub>D</sub>, is a physical constant characteristic of a given optically active compound. For example, (+)-lactic acid has [α]<sub>D</sub> = +3.82, and (−)-lactic acid has [α]<sub>D</sub> = −3.82. That is, the two enantiomers rotate plane-polarized light to exactly the same extent but in opposite directions. Note that the units of specific rotation are [(deg **·** cm<sup>2</sup>)/g] but the values are usually expressed without units. Some additional examples are listed in **TABLE 5.1**.
>
> > [!figure] TABLE 5.1
> > Specific Rotations of Some Organic Molecules
> > ![[ch05-022.webp|290]]
>
> ![[ch05-025.webp|39]]
>
> > [!worked] Worked Example 5.2: Calculating an Optical Rotation
> > A 1.20 g sample of cocaine, [α]<sub>D</sub> = −16, was dissolved in 7.50 mL of chloroform and placed in a sample tube having a pathlength of 5.00 cm. What was the observed rotation?
> >
> > ![[ch05-028.webp|201]]
> >
> > **Strategy**
> >
> > Since
> >
> > ![[ch05-026.webp|75]]
> >
> > Then where [α]<sub>D</sub> = −16; l = 5.00 cm = 0.500 dm; c = 1.20 g/7.50 cm<sup>3</sup> = 0.160 g/cm<sup>3</sup>
> >
> > **Solution**
> >
> > ![[ch05-024.webp|194]]
> >
>
> > [!question]- Problem 5-5
> > Is cocaine (Worked Example 5.2) dextrorotatory or levorotatory?
> >
> > > [!book]- Book answer
> > > Levorotatory
>
> > [!question]- Problem 5-6
> > A 1.50 g sample of coniine, the toxic extract of poison hemlock, was dissolved in 10.0 mL of ethanol and placed in a sample cell with a 5.00 cm pathlength. The observed rotation at the sodium D line was +1.21°. Calculate [α]<sub>D</sub> for coniine.
> > ![[ch05-027.webp|520]]
> >
> > > [!book]- Book answer
> > > +16.1°


## 5.4 Pasteur’s Discovery of Enantiomers

> [!sec]- Read 5.4
> Little was done to build on Biot’s discovery of optical activity until 1848, when Louis Pasteur began work on a study of crystalline tartaric acid salts derived from wine. On crystallizing a concentrated solution of sodium ammonium tartrate below 28 °C, Pasteur made the surprising observation that two distinct kinds of crystals were obtained. Furthermore, the two kinds of crystals were nonsuperimposable mirror images and were related in the same way that a right hand is related to a left hand.
>
> Working carefully with tweezers, Pasteur was able to separate the crystals into two piles, one of “right-handed” crystals and one of “left-handed” crystals, like those shown in **FIGURE 5.7**. Although the original sample, a 50 : 50 mixture of right and left, was optically inactive, solutions of the crystals from each of the sorted piles were optically active and their specific rotations were equal in magnitude but opposite in sign.
>
> *FIGURE 5.7 Drawings of sodium ammonium tartrate crystals taken from Pasteur’s original sketches. One of the crystals is dextrorotatory in solution, and the other is levorotatory.*
>
> Pasteur was far ahead of his time. Although the structural theory of Kekulé had not yet been proposed, Pasteur explained his results by speaking of the molecules themselves, saying, “There is no doubt that [in the dextro tartaric acid] there exists an asymmetric arrangement having a nonsuperimposable image. It is no less certain that the atoms of the levo acid have precisely the inverse asymmetric arrangement.” Pasteur’s vision was extraordinary, for it was not until 25 years later that his ideas regarding asymmetric carbon atoms were confirmed.
>
> Today, we would describe Pasteur’s work by saying that he had discovered enantiomers. **Enantiomers**, also called **optical isomers**, have identical physical properties, such as melting point and boiling point, but differ in the direction in which their solutions rotate plane-polarized light.


## 5.5 Sequence Rules for Specifying Configuration

> [!sec]- Read 5.5
> Structural drawings provide a visual representation of stereochemistry, but a written method for indicating the three-dimensional arrangement, or **configuration**, of substituents at a chirality center is also needed. The method used a set of **sequence rules** to rank the four groups attached to the chirality center and then looks at the handedness with which those groups are attached. Called the **Cahn–Ingold–Prelog rules** after the chemists who proposed them, the sequence rules are as follows:
>
> #### RULE 1
>
> **Look at the four atoms directly attached to the chirality center, and rank them according to atomic number.** The atom with the highest atomic number has the highest ranking (first), and the atom with the lowest atomic number (usually hydrogen) has the lowest ranking (fourth). When different isotopes of the same element are compared, such as deuterium (<sup>2</sup>H) and protium (<sup>1</sup>H), the heavier isotope ranks higher than the lighter isotope. Thus, atoms commonly found in organic compounds have the following order.
>
> ![[ch05-030.webp|425]]
>
> #### RULE 2
>
> **If a decision can’t be reached by ranking the first atoms in the substituent, look at the second, third, or** **fourth atoms away from the chirality center until the first difference is found.** A −CH<sub>2</sub>CH<sub>3</sub> substituent and a −CH<sub>3</sub> substituent are equivalent by rule 1 because both have carbon as the first atom. By rule 2, however, ethyl ranks higher than methyl because ethyl has a carbon as its highest second atom, while methyl has only hydrogen as its second atom. Look at the following pairs of examples to see how the rule works:
>
> ![[ch05-029.webp|356]]
>
> #### RULE 3
>
> **Multiple-bonded atoms are equivalent to the same number of single-bonded atoms.** For example, an aldehyde substituent (
>
> ), which has a carbon atom doubly bonded to one oxygen, is equivalent to a substituent having a carbon atom singly bonded to two oxygens:
>
> ![[ch05-033.webp|438]]
>
> As further examples, the following pairs are equivalent:
>
> ![[ch05-032.webp|448]]
>
> Having ranked the four groups attached to a chiral carbon, we describe the stereochemical configuration around the carbon by orienting the molecule so that the group with the lowest ranking (4) points directly away from us. We then look at the three remaining substituents, which now appear to radiate toward us like the spokes on a steering wheel (**FIGURE 5.8**). If a curved arrow drawn from the highest to second-highest to third-highest ranked substituent (1 → 2 → 3) is clockwise, we say that the chirality center has the **R configuration** (Latin rectus, meaning “right”). If an arrow from 1 → 2 → 3 is counterclockwise, the chirality center has the **S** **configuration** (Latin sinister, meaning “left”). To remember these assignments, think of a car’s steering wheel when making a Right (clockwise) turn.
>
> > [!figure] FIGURE 5.8
> > ![[ch05-031.webp|534]]
> > Assigning R and S configurations to chirality centers. When the molecule is oriented so that the lowest-ranked group (4) is toward the rear, the remaining three groups radiate toward the viewer like the spokes of a steering wheel. If the direction of travel 1 → 2 → 3 is clockwise (right turn), the center has the R configuration. If the direction of travel 1 → 2 → 3 is counterclockwise (left turn), the center is S.
>
> Look at (−)-lactic acid in **FIGURE 5.9** for an example of how to assign configuration. Sequence rule 1 says that −OH is ranked 1 and −H is ranked 4, but it doesn’t allow us to distinguish between −CH<sub>3</sub> and −CO<sub>2</sub>H because both groups have carbon as their first atom. Sequence rule 2, however, says that −CO<sub>2</sub>H ranks higher than −CH<sub>3</sub> because O (the highest second atom in −CO<sub>2</sub>H) outranks H (the highest second atom in −CH<sub>3</sub>). Now, turn the molecule so that the fourth-ranked group (−H) is oriented toward the rear, away from the observer. Since a curved arrow from 1 (−OH) to 2 (−CO<sub>2</sub>H) to 3 (−CH<sub>3</sub>) is clockwise (right turn of the steering wheel), (−)-lactic acid has the R configuration. Applying the same procedure to (+)-lactic acid leads to the opposite assignment.
>
> > [!figure] FIGURE 5.9
> > ![[ch05-035.webp|481]]
> > Assigning configuration to (a) (R)-(−)-lactic acid and (b) (S)-(+)-lactic acid.
>
> Further examples are provided by naturally occurring (−)-glyceraldehyde and (+)-alanine, which both have the S configuration as shown in **FIGURE 5.10**. Note that the sign of optical rotation, (+) or (−), is not related to the R,S designation. (S)-Glyceraldehyde happens to be levorotatory (−), and (S)-alanine happens to be dextrorotatory (+). There is no simple correlation between R,S configuration and direction or magnitude of optical rotation.
>
> > [!figure] FIGURE 5.10
> > ![[ch05-034.webp|440]]
> > Assigning configuration to (a) (−)-glyceraldehyde. (b) (+)-alanine. Both happen to have the S configuration, although one is levorotatory and the other is dextrorotatory.
>
> One additional point needs to be mentioned—the matter of **absolute configuration**. How do we know that the assignments of R and S configuration are correct in an absolute sense, rather than a relative, sense? Since there is no correlation between the R,S configuration and the direction or magnitude of optical rotation, how do we know that the R configuration belongs to the levorotatory enantiomer of lactic acid? This difficult question was finally solved in 1951, when an X-ray diffraction method was found for determining the absolute spatial arrangement of atoms in a molecule. Based on those results, we can say with certainty that the R,S conventions are correct.
>
> ![[ch05-039.webp|39]]
>
> > [!worked] Worked Example 5.3: Assigning Configuration to Chirality Centers
> > Orient each of the following drawings so that the lowest-ranked group is toward the rear, and then assign R or S configuration to each:
> >
> > ![[ch05-036.webp|294]]
> >
> > **Strategy**
> >
> > It takes practice to be able to visualize and orient a chirality center in three dimensions. You might start by indicating where the observer must be located—180° opposite the lowest-ranked group. Then imagine yourself in the position of the observer, and redraw what you would see.
> >
> > **Solution**
> >
> > In **(a)**, you would be located in front of the page toward the top right of the molecule, and you would see group 2 to your left, group 3 to your right, and group 1 below you. This corresponds to an R configuration.
> >
> > ![[ch05-037.webp|405]]
> >
> > In **(b)**, you would be located behind the page toward the top left of the molecule from your point of view, and you would see group 3 to your left, group 1 to your right, and group 2 below you. This also corresponds to an R configuration.
> >
> > ![[ch05-038.webp|403]]
> >
> > ![[ch05-040.webp|39]]
> >
>
> > [!worked] Worked Example 5.4: Drawing the Three-Dimensional Structure of a Specific Enantiomer
> > Draw a tetrahedral representation of (R)-2-chlorobutane.
> >
> > **Strategy**
> >
> > Begin by ranking the four substituents bonded to the chirality center: (1) −Cl, (2) −CH<sub>2</sub>CH<sub>3</sub>, (3) −CH<sub>3</sub>, (4) −H. To draw a tetrahedral representation of the molecule, orient the lowest-ranked group (−H) away from you and imagine that the other three groups are coming out of the page toward you. Then, place the remaining three substituents such that the direction of travel 1 → 2 → 3 is clockwise (right turn), and tilt the molecule toward you to bring the rear hydrogen into view. Using molecular models is a real help in working problems of this sort.
> >
> > **Solution**
> >
> > ![[ch05-048.webp|356]]
> >
>
> > [!question]- Problem 5-7
> > Which member in each of the following sets ranks higher?
> > **(a)** −H or −Br **(b)** −Cl or −Br **(c)** −CH<sub>3</sub> or −CH<sub>2</sub>CH<sub>3</sub> **(d)** −NH<sub>2</sub> or −OH **(e)** −CH<sub>2</sub>OH or −CH<sub>3</sub>
> > **(f)** −CH<sub>2</sub>OH or −CH O
> >
> > > [!book]- Book answer
> > > **(a)** −Br **(b)** −Br **(c)** −CH<sub>2</sub>CH<sub>3</sub> **(d)** −OH **(e)** −CH<sub>2</sub>OH **(f)** −CH O
>
> > [!question]- Problem 5-8
> > Rank each of the following sets of substituents:
> > **(a)** −H, −OH, −CH<sub>2</sub>CH<sub>3</sub>, −CH<sub>2</sub>CH<sub>2</sub>OH **(b)** −CO<sub>2</sub>H, −CO<sub>2</sub>CH<sub>3</sub>, −CH<sub>2</sub>OH, −OH
> > **(c)** −CN, −CH<sub>2</sub>NH<sub>2</sub>, −CH<sub>2</sub>NHCH<sub>3</sub>, −NH<sub>2</sub> **(d)** −SH, −CH<sub>2</sub>SCH<sub>3</sub>, −CH<sub>3</sub>, −SSCH<sub>3</sub>
> >
> > > [!book]- Book answer
> > > **(a)** −OH, −CH<sub>2</sub>CH<sub>2</sub>OH, −CH<sub>2</sub>CH<sub>3</sub>, −H **(b)** −OH, −CO<sub>2</sub>CH<sub>3</sub>, −CO<sub>2</sub>H, −CH<sub>2</sub>OH
> > > **(c)** −NH<sub>2</sub>, −CN, −CH<sub>2</sub>NHCH<sub>3</sub>, −CH<sub>2</sub>NH<sub>2</sub> **(d)** −SSCH<sub>3</sub>, −SH, −CH<sub>2</sub>SCH<sub>3</sub>, −CH<sub>3</sub>
>
> > [!question]- Problem 5-9
> > Orient each of the following drawings so that the lowest-ranked group is toward the rear, and then assign R or S configuration:
> > **(a)**
> > **(b)**
> > **(c)**
> > ![[ch05-047.webp|520]]
> > ![[ch05-046.webp|520]]
> > ![[ch05-045.webp|520]]
> >
> > > [!book]- Book answer
> > > **(a)** S **(b)** R **(c)** S
>
> > [!question]- Problem 5-10
> > Assign R or S configuration to the chirality center in each of the following molecules:
> > **(a)**
> > **(b)**
> > **(c)**
> > ![[ch05-044.webp|520]]
> > ![[ch05-043.webp|520]]
> > ![[ch05-042.webp|520]]
> >
> > > [!book]- Book answer
> > > **(a)** S **(b)** S **(c)** R
>
> > [!question]- Problem 5-11
> > Draw a tetrahedral representation of (S)-2-pentanol (2-hydroxypentane).
> >
> > > [!book]- Book answer
> > > ![[answers-084.webp|520]]
>
> > [!question]- Problem 5-12
> > Assign R or S configuration to the chirality center in the following molecular model of the amino acid methionine (blue = N, yellow = S):
> > ![[ch05-041.webp|520]]
> >
> > > [!book]- Book answer
> > > S


## 5.6 Diastereomers

> [!sec]- Read 5.6
> Molecules like lactic acid, alanine, and glyceraldehyde are relatively simple because each has only one chirality center and thus only two stereoisomers. The situation becomes more complex, however, with molecules that have more than one chirality center. As a general rule, a molecule with n chirality centers can have up to 2<sup>n</sup> stereoisomers (although it may have fewer, as we’ll see below). Take the amino acid threonine (2-amino-3-hydroxybutanoic acid), for example. Since threonine has two chirality centers (C2 and C3), there are four possible stereoisomers, as shown in **FIGURE 5.11**. Check for yourself that the R,S configurations of all stereoisomers are correct.
>
> > [!figure] FIGURE 5.11
> > ![[ch05-050.webp|627]]
> > The four stereoisomers of 2-amino-3-hydroxybutanoic acid.
>
> The four stereoisomers of 2-amino-3-hydroxybutanoic acid can be grouped into two pairs of enantiomers. The 2R,3R stereoisomer is the mirror image of 2S,3S, and the 2R,3S stereoisomer is the mirror image of 2S,3R. But what is the relationship between any two molecules that are not mirror images? What, for instance, is the relationship between the 2R,3R isomer and the 2R,3S isomer? They are stereoisomers, yet they aren’t enantiomers. To describe such a relationship, we need a new term—diastereomer.
>
> **Diastereomers** (dia-**stair**-e-oh-mers) are stereoisomers that are not mirror images. Since we used the right-hand/left-hand analogy to describe the relationship between two enantiomers, we might extend the analogy by saying that the relationship between diastereomers is like that of hands from different people. Your hand and your friend’s hand look similar, but they aren’t identical and they aren’t mirror images. The same is true of diastereomers: they’re similar, but they aren’t identical and they aren’t mirror images.
>
> Note carefully the difference between enantiomers and diastereomers: enantiomers have opposite configurations at all chirality centers, whereas diastereomers have opposite configurations at some (one or more) chirality centers but the same configuration at others. A full description of the four stereoisomers of threonine is given in **TABLE 5.2**. Of the four, only the 2S,3R isomer, [α]<sub>D</sub> = −28.3, occurs naturally in plants and animals and is an essential nutrient for humans. This result is typical: most biological molecules are chiral, and usually only one stereoisomer is found in nature.
>
> > [!figure] TABLE 5.2
> > Relationships among the Four Stereoisomers of
> > ![[ch05-049.webp|294]]
>
> > [!figure] TABLE 5.2
> > Relationships among the Four Stereoisomers of
> > ![[ch05-051.webp|294]]
>
> In the special case where two diastereomers differ at only one chirality center but are the same at all others, we say that the compounds are **epimers**. Cholestanol and coprostanol, for instance, are both found in human feces, and both have nine chirality centers. Eight of the nine are identical, but the one at C5 is different. Thus, cholestanol and coprostanol are epimeric at C5.
>
> ![[ch05-057.webp|459]]
>
> > [!question]- Problem 5-13
> > One of the following molecules **(a)**–**(d)** is D-erythrose 4-phosphate, an intermediate in the Calvin photosynthetic cycle by which plants incorporate CO<sub>2</sub> into carbohydrates. If D-erythrose 4-phosphate has R stereochemistry at both chirality centers, which of the structures is it? Which of the remaining three structures is the enantiomer of D-erythrose 4-phosphate, and which are diastereomers?
> > **(a)**
> > **(b)**
> > **(c)**
> > **(d)**
> > ![[ch05-056.webp|520]]
> > ![[ch05-055.webp|520]]
> > ![[ch05-054.webp|520]]
> > ![[ch05-053.webp|520]]
> >
> > > [!book]- Book answer
> > > Compound **(a)** is D-erythrose 4-phosphate, **(d)** is its enantiomer, and **(b)** and **(c)** are diastereomers.
>
> > [!question]- Problem 5-14
> > How many chirality centers does morphine have? How many stereoisomers of morphine are possible in principle?
> > ![[ch05-052.webp|520]]
> >
> > > [!book]- Book answer
> > > Five chirality centers and 2<sup>5</sup> = 32 stereoisomers
>
> > [!question]- Problem 5-15
> > Assign R or S configuration to each chirality center in the following molecular model of the amino acid isoleucine (blue = N):
> > ![[ch05-061.webp|520]]
> >
> > > [!book]- Book answer
> > > S,S


## 5.7 Meso Compounds

> [!sec]- Read 5.7
> Let’s look at another example (**Section 5.4**) of a compound with more than one chirality center: the tartaric acid used by Pasteur. The four stereoisomers can be drawn as follows:
>
> ![[ch05-060.webp|399]]
>
> The 2R,3R and 2S,3S structures are nonsuperimposable mirror images and therefore represent a pair of enantiomers. A close look at the 2R,3S and 2S,3R structures, however, shows that they are superimposable, and thus identical, as can be seen by rotating one structure 180°.
>
> ![[ch05-059.webp|251]]
>
> The 2R,3S and 2S,3R structures are identical because the molecule has a plane of symmetry and is therefore achiral. The symmetry plane cuts through the C2–C3 bond, making one half of the molecule a mirror image of the other half (**FIGURE 5.12**). Because of the plane of symmetry, the molecule is achiral, despite the fact that it has two chirality centers. Such compounds, which are achiral, yet contain chirality centers, are called **meso** **compounds (me-zo)**. Thus, tartaric acid exists in three stereoisomeric forms: two enantiomers and one meso form.
>
> > [!figure] FIGURE 5.12
> > ![[ch05-058.webp|299]]
> > A symmetry plane through the C2–C3 bond of meso-tartaric acid makes the molecule achiral.
>
> Some physical properties of the three stereoisomers are listed in **TABLE 5.3**. The (+)- and (−)-tartaric acids have identical melting points, solubilities, and densities, but they differ in the sign of their rotation of plane-polarized light. The meso isomer, by contrast, is diastereomeric with the (+) and (−) forms. It has no mirror-image relationship to (+)- and (−)-tartaric acids, is a different compound altogether, and thus has different physical properties.
>
> > [!figure] TABLE 5.3
> > Some Properties of the Stereoisomers of Tartaric Acid Some Properties of the Stereoisomers of Tartaric Acid
> > ![[ch05-062.webp|475]]
>
> ![[ch05-063.webp|39]]
>
> > [!worked] Worked Example 5.5: Distinguishing Chiral Compounds from Meso Compounds
> > Does cis-1,2-dimethylcyclobutane have any chirality centers? Is it chiral?
> >
> > **Strategy**
> >
> > To see whether a chirality center is present, look for a carbon atom bonded to four different groups. To see whether the molecule is chiral, look for the presence or absence of a symmetry plane. Not all molecules with chirality centers are chiral overall—meso compounds are an exception.
> >
> > **Solution**
> >
> > A look at the structure of cis-1,2-dimethylcyclobutane shows that both methyl-bearing ring carbons (C1 and C2) are chirality centers. Overall, though, the compound is achiral because there is a symmetry plane bisecting the ring between C1 and C2. Thus, the molecule is a meso compound.
> >
> > ![[ch05-068.webp|144]]
> >
>
> > [!question]- Problem 5-16
> > Which of the following structures represent meso compounds?
> > **(a)**
> > **(b)**
> > **(c)**
> > **(d)**
> > ![[ch05-067.webp|520]]
> > ![[ch05-066.webp|520]]
> > ![[ch05-065.webp|520]]
> > ![[ch05-064.webp|520]]
> >
> > > [!book]- Book answer
> > > Compounds **(a)** and **(d)** are meso.
>
> > [!question]- Problem 5-17
> > Which of the following have a meso form? (Recall that the -ol suffix refers to an alcohol, ROH.)
> > **(a)** 2,3-Butanediol  **(b)** 2,3-Pentanediol  **(c)** 2,4-Pentanediol
> >
> > > [!book]- Book answer
> > > Compounds **(a)** and **(c)** have meso forms.
>
> > [!question]- Problem 5-18
> > Does the following structure represent a meso compound? If so, indicate the symmetry plane.
> > ![[ch05-070.webp|520]]
> >
> > > [!book]- Book answer
> > > ![[answers-083.webp|520]]


## 5.8 Racemic Mixtures and the Resolution of Enantiomers

> [!sec]- Read 5.8
> To end this discussion of stereoisomerism, let’s return for a last look at Pasteur’s pioneering work, described in **Section 5.4**. Pasteur took an optically inactive tartaric acid salt and found that he could crystallize from it two optically active forms having what we would now call 2R,3R and 2S,3S configurations. But what was the optically inactive form he started with? It couldn’t have been meso-tartaric acid, because meso-tartaric acid is a different chemical compound and can’t interconvert with the two chiral enantiomers without breaking and re-forming chemical bonds.
>
> The answer is that Pasteur started with a 50 : 50 mixture of the two chiral tartaric acid enantiomers. Such a mixture is called a **racemate** (**rass**-uh-mate), or **racemic mixture,** and is denoted by either the symbol (±) or the prefix d,l to indicate an equal mixture of dextrorotatory and levorotatory forms. Racemates show no optical rotation because the (+) rotation from one enantiomer exactly cancels the (−) rotation from the other. Through good luck, Pasteur was able to separate, or resolve, racemic tartaric acid into its (+) and (−) enantiomers. Unfortunately, the fractional crystallization technique he used doesn’t work for most racemates, so other methods are needed.
>
> The most common method for resolving the racemate of a chiral carboxylic acid (RCO<sub>2</sub>H) is to carry out an acid-base reaction between the acid and an amine base (RNH<sub>2</sub>) to yield an ammonium salt:
>
> ![[ch05-069.webp|274]]
>
> To understand how this method of resolution works, let’s see what happens when a racemic mixture of chiral acids, such as (+)- and (−)-lactic acids, reacts with an achiral amine base, such as methylamine, CH<sub>3</sub>NH<sub>2</sub>. The situation is analogous to what happens when left and right hands (chiral) pick up a ball (achiral). Both left and right hands pick up the ball equally well, and the products—ball in right hand versus ball in left hand—are mirror images. In the same way, both (+)- and (−)-lactic acid react with methylamine equally well, and the product is a racemic mixture of the two enantiomers methylammonium (+)-lactate and methylammonium (−)-lactate (**FIGURE 5.13**).
>
> > [!figure] FIGURE 5.13
> > ![[ch05-071.webp|396]]
> > Reaction of racemic lactic acid with achiral methylamine gives a racemic mixture of ammonium salts.
>
> Now let’s see what happens when the racemic mixture of (+)- and (−)-lactic acids reacts with a single enantiomer of a chiral amine base, such as (R)-1-phenylethylamine. The situation is analogous to what happens when left and right hands (chiral) put on a right-handed glove (also chiral). Left and right hands don’t put on the right-handed glove in the same way, so the products—right hand in right glove versus left hand in right glove—are not mirror images; they’re similar but different.
>
> In the same way, (+)- and (−)-lactic acids react with (R)-1-phenylethylamine to give two different products (**FIGURE 5.14**). (R)-Lactic acid reacts with (R)-1-phenylethylamine to give the R,R salt, and (S)-lactic acid reacts with the R amine to give the S,R salt. The two salts are diastereomers, not enantiomers. They have different chemical and physical properties, and it may therefore be possible to separate them by crystallization or some other means. Once separated, acidification of the two diastereomeric salts with a strong acid makes it possible to isolate the two pure enantiomers of lactic acid and to recover the chiral amine for reuse.
>
> > [!figure] FIGURE 5.14
> > ![[ch05-072.webp|540]]
> > Reaction of racemic lactic acid with (R)-1-phenylethylamine yields a mixture of diastereomeric ammonium salts, which have different properties and can be separated.
>
> ![[ch05-073.webp|39]]
>
> > [!worked] Worked Example 5.6: Predicting the Chirality of a Reaction Product
> > We’ll see in **Section 21.3** that carboxylic acids (RCO<sub>2</sub>H) react with alcohols (R′OH) to form esters (RCO<sub>2</sub>R′). Suppose that (±)-lactic acid reacts with CH<sub>3</sub>OH to form the ester, methyl lactate. What stereochemistry would you expect the product(s) to have? What is the relationship of the products?
> >
> > ![[ch05-077.webp|344]]
> >
> > **Solution**
> >
> > Reaction of a racemic acid with an achiral alcohol such as methanol yields a racemic mixture of mirror-image (enantiomeric) products.
> >
> > ![[ch05-076.webp|430]]
> >
>
> > [!question]- Problem 5-19
> > Suppose that acetic acid (CH<sub>3</sub>CO<sub>2</sub>H) reacts with (S)-2-butanol to form an ester (see Worked Example 5.6). What stereochemistry would you expect the product(s) to have? What is the relationship of the products?
> > ![[ch05-075.webp|520]]
> >
> > > [!book]- Book answer
> > > The product is pure S-ester. No new chirality centers are formed during the reaction, and the configuration at the chirality center of (S)-2-butanol is unchanged.
>
> > [!question]- Problem 5-20
> > What stereoisomers would result from reaction of (±)-lactic acid with (S)-1-phenylethylamine, and what is the relationship between them?
> > ![[ch05-074.webp|520]]
> > **FIGURE 5.15 A summary of the different kinds of isomers.**
> >
> > > [!book]- Book answer
> > > Two diastereomeric salts: (R)-lactic acid plus (S)-1-phenylethylamine and (S)-lactic acid plus (S)-1-phenylethylamine


## 5.9 A Review of Isomerism

> [!sec]- Read 5.9
> As noted on several previous occasions, isomers are compounds with the same chemical formula but different structures. We’ve seen several kinds of isomers in the past few chapters, and it’s a good idea at this point to see how they relate to one another (**FIGURE 5.15**).
>
> There are two fundamental types of isomers, both of which we’ve now encountered: constitutional isomers and stereoisomers.
>
> **Constitutional isomers** (**Section 3.2**) are compounds whose atoms are connected differently. Among the kinds of constitutional isomers we’ve seen are skeletal, functional, and positional isomers.
>
> ![[ch05-079.webp|419]]
>
> **Stereoisomers** (**Section 4.2**) are compounds whose atoms are connected in the same order but with a different spatial arrangement. Among the kinds of stereoisomers we’ve seen are enantiomers, diastereomers, and cis–trans isomers of cycloalkanes. Actually, cis–trans isomers are just a subclass of diastereomers because they are non–mirror-image stereoisomers:
>
> ![[ch05-078.webp|471]]
>
> > [!question]- Problem 5-21
> > What kinds of isomers are the following pairs?
> > **(a)** (S)-5-Chloro-2-hexene and chlorocyclohexane
> > **(b)** (2R,3R)-Dibromopentane and (2S,3R)-dibromopentane
> >
> > > [!book]- Book answer
> > > **(a)** Constitutional isomers **(b)** Diastereomers


## 5.10 Chirality at Nitrogen, Phosphorus, and Sulfur

> [!sec]- Read 5.10
> As noted previously, the most common cause of chirality in a molecule is the presence of four different substituents bonded to a tetrahedral atom. Although that atom is usually carbon, it doesn’t necessarily have to be. Nitrogen, phosphorus, and sulfur atoms are all commonly encountered in organic molecules, and can all be chirality centers. We know, for instance, that trivalent nitrogen is tetrahedral, with its lone pair of electrons acting as the fourth “substituent” (**Section 1.10**). Is trivalent nitrogen chiral? Does a compound such as ethylmethylamine exist as a pair of enantiomers?
>
> The answer is both yes and no. Yes in principle, but no in practice. It turns out that most trivalent nitrogen compounds undergo a rapid umbrella-like inversion that interconverts enantiomers, so we can’t isolate individual enantiomers except in special cases.
>
> ![[ch05-083.webp|271]]
>
> A similar situation occurs in trivalent phosphorus compounds, called phosphines, but the inversion at phosphorus is substantially slower than inversion at nitrogen, so stable chiral phosphines can be isolated. (R)-and (S)-methylpropylphenylphosphine, for instance, are configurationally stable for several hours at 100 °C. We’ll see the importance of phosphine chirality in **Section 26.7** in connection with the synthesis of chiral amino acids.
>
> ![[ch05-082.webp|329]]
>
> Divalent sulfur compounds are achiral, but trivalent sulfur compounds called sulfonium salts (R<sub>3</sub>S<sup>+</sup>) can be chiral. Like phosphines, sulfonium salts undergo relatively slow inversion, so chiral sulfonium salts are configurationally stable and can be isolated. Perhaps the best known example is the coenzyme S-adenosylmethionine, the so-called biological methyl donor, which is involved in many metabolic pathways as a source of CH<sub>3</sub> groups. (The “S” in the name S-adenosylmethionine stands for sulfur and means that the adenosyl group is attached to the sulfur atom of the amino acid methionine.) The molecule has S stereochemistry at sulfur and is configurationally stable for several days at room temperature. Its R enantiomer is also known but is not biologically active.
>
> ![[ch05-081.webp|368]]


## 5.11 Prochirality

> [!sec]- Read 5.11
> Closely related to the concept of chirality, and particularly important in biological chemistry, is the notion of prochirality. A molecule is said to be **prochiral** if it can be converted from achiral to chiral in a single chemical step. For instance, an unsymmetrical ketone like 2-butanone is prochiral because it can be converted to the chiral alcohol 2-butanol by the addition of hydrogen, as we’ll see in **Section 17.4**.
>
> ![[ch05-080.webp|244]]
>
> Which enantiomer of 2-butanol is produced depends on which face of the planar carbonyl group undergoes reaction. To distinguish between the possibilities, we use the stereochemical descriptors Re and Si. Rank the three groups attached to the trigonal, sp<sup>2</sup>-hybridized carbon, and imagine curved arrows from the highest to second-highest to third-highest ranked substituents. The face on which the arrows curve clockwise is designated the **Re face** (similar to R), and the face on which the arrows curve counterclockwise is designated the **Si face** (similar to S). In this example, addition of hydrogen from the Re face gives (S)-2-butane, and addition from the Si face gives (R)-2-butane.
>
> ![[ch05-087.webp|426]]
>
> In addition to compounds with planar, sp<sup>2</sup>-hybridized atoms, compounds with tetrahedral, sp<sup>3</sup>-hybridized atoms can also be prochiral. An sp<sup>3</sup>-hybridized atom is said to be a **prochirality center** if, by changing one of its attached groups, it becomes a chirality center. The −CH<sub>2</sub>OH carbon atom of ethanol, for instance, is a prochirality center because changing one of its attached −H atoms converts it into a chirality center.
>
> ![[ch05-086.webp|256]]
>
> To distinguish between the two identical atoms (or groups of atoms) on a prochirality center, we imagine a change that will raise the ranking of one atom over the other without affecting its rank with respect to other attached groups. On the −CH<sub>2</sub>OH carbon of ethanol, for instance, we might imagine replacing one of the <sup>1</sup>H atoms (protium) by <sup>2</sup>H (deuterium). The newly introduced <sup>2</sup>H atom ranks higher than the remaining <sup>1</sup>H atom, but it remains lower than other groups attached to the carbon. Of the two identical atoms in the original compound, the atom whose replacement leads to an R chirality center is said to be **pro-R** and the atom whose replacement leads to an S chirality center is **pro-S**.
>
> ![[ch05-085.webp|336]]
>
> A large number of biological reactions involve prochiral compounds. One of the steps in the citric acid cycle by which food is metabolized, for instance, is the addition of H<sub>2</sub>O to fumarate to give malate. Addition of −OH occurs on the Si face of a fumarate carbon and gives (S)-malate as product.
>
> ![[ch05-084.webp|276]]
>
> As another example, studies with deuterium-labeled substrates have shown that the reaction of ethanol with the coenzyme nicotinamide adenine dinucleotide (NAD<sup>+</sup>), catalyzed by yeast alcohol dehydrogenase, occurs with exclusive removal of the pro-R hydrogen from ethanol and with addition only to the Re face of NAD<sup>+</sup>.
>
> ![[ch05-095.webp|457]]
>
> Determining the stereochemistry of reactions at prochirality centers is a powerful method for studying detailed mechanisms in biochemical reactions. As just one example, the conversion of citrate to cis-aconitate in the citric acid cycle has been shown to occur with loss of a pro-R hydrogen, implying that the OH and H groups leave from opposite sides of the molecule.
>
> ![[ch05-094.webp|475]]
>
> > [!question]- Problem 5-22
> > Identify the indicated hydrogens in the following molecules as pro-R or pro-S:
> > **(a)**
> > **(b)**
> > ![[ch05-093.webp|520]]
> > ![[ch05-092.webp|520]]
> >
> > > [!book]- Book answer
> > > **(a)**
> > > **(b)**
> > > ![[answers-099.webp|520]]
> > > ![[answers-098.webp|520]]
>
> > [!question]- Problem 5-23
> > Identify the indicated faces of carbon atoms in the following molecules as Re or Si:
> > **(a)**
> > **(b)**
> > ![[ch05-091.webp|520]]
> > ![[ch05-090.webp|520]]
> >
> > > [!book]- Book answer
> > > **(a)**
> > > **(b)**
> > > ![[answers-097.webp|520]]
> > > ![[answers-096.webp|520]]
>
> > [!question]- Problem 5-24
> > The lactic acid that builds up in tired muscles is formed from pyruvate. If the reaction occurs with addition of hydrogen to the Re face of pyruvate, what is the stereochemistry of the product?
> > ![[ch05-089.webp|520]]
> >
> > > [!book]- Book answer
> > > (S)-Lactate
>
> > [!question]- Problem 5-25
> > The aconitase-catalyzed addition of water to cis-aconitate in the citric acid cycle occurs with the following stereochemistry. Does the addition of the OH group occur on the Re or Si face of the substrate? What about the addition of the H? Do the H and OH groups add from the same side of the double bond or from opposite sides?
> > ![[ch05-088.webp|520]]
> >
> > > [!book]- Book answer
> > > The −OH adds to the Re face of C2, and −H adds to the Re face of C3. The overall addition has anti stereochemistry.


## 5.12 Chirality in Nature and Chiral Environments

> [!sec]- Read 5.12
> Although the different enantiomers of a chiral molecule have the same physical properties, they usually have different biological properties. For example, a change in chirality can affect the biological properties of many drugs, such as fluoxetine, a heavily prescribed medication sold under the trade name Prozac. Racemic fluoxetine is an effective antidepressant but has no activity against migraine. The pure S enantiomer, however, works remarkably well in preventing migraine. Other examples of how chirality affects biological properties are given in the Chapter 5 Chemistry Matters at the end of this chapter.
>
> ![[ch05-097.webp|450]]
>
> Why do different enantiomers have different biological properties? To have a biological effect, a substance typically must fit into an appropriate receptor that has a complementary shape. But because biological receptors are chiral, only one enantiomer of a chiral substrate can fit, just as only a right hand can fit into a right-handed glove. The mirror-image enantiomer will be a misfit, like a left hand in a right-handed glove. A representation of the interaction between a chiral molecule and a chiral biological receptor is shown in **FIGURE** **5.16**: one enantiomer fits the receptor perfectly, but the other does not.
>
> > [!figure] FIGURE 5.16
> > ![[ch05-096.webp|479]]
> > Interaction of a chiral object with a chiral receptor. A left hand interacts with a chiral object, much as a biological receptor interacts with a chiral molecule. (a) One enantiomer fits into the hand perfectly: green thumb, red palm, and gray pinkie finger, with the blue substituent exposed. (b) The other enantiomer, however, can’t fit into the hand. When the green thumb and gray pinkie finger interact appropriately, the palm holds a blue substituent rather than a red one, with the red substituent exposed.
>
> The hand-in-glove fit of a chiral substrate into a chiral receptor is relatively straightforward, but it’s less obvious how a prochiral substrate can undergo a selective reaction. Take the reaction of ethanol with NAD<sup>+</sup> catalyzed by yeast alcohol dehydrogenase. As we saw at the end of **Section 5.11**, this reaction occurs with exclusive removal of the pro-R hydrogen from ethanol and with addition only to the Re face of the NAD<sup>+</sup> carbon.
>
> We can understand this result by imagining that the chiral enzyme receptor again has three binding sites, as in **FIGURE 5.16**. When green and gray substituents of a prochiral substrate are held appropriately, however, only one of the two red substituents—say, the pro-S one—is also held while the other, pro-R, substituent is exposed for reaction.
>
> We describe the situation by saying that the receptor provides a **chiral environment** for the substrate. In the absence of a chiral environment, the two red substituents are chemically identical, but in the presence of a chiral environment, they are chemically distinctive (**FIGURE 5.17**a). The situation is similar to what happens when you pick up a coffee mug. By itself, the mug has a plane of symmetry and is achiral. When you pick up the mug, however, your hand provides a chiral environment so that one side becomes much more accessible and easier to drink from than the other (**FIGURE 5.17**b).
>
> > [!figure] FIGURE 5.17
> > ![[ch05-098.webp|535]]
> > (a) When a prochiral molecule is held in a chiral environment, the two seemingly identical substituents are distinguishable. (b) Similarly, when an achiral coffee mug is held in the chiral environment of your hand, it’s much easier to drink from one side than the other because the two sides of the mug are now distinguishable.
>
> ![[ch05-101.webp|56]]


## Chemistry Matters

> [!sec]- Read Chemistry Matters
> #### Chiral Drugs
>
> The many hundreds of different pharmaceutical agents approved for use by the U.S. Food and Drug Administration come from many sources. Many drugs are isolated directly from plants or bacteria, and others are made by chemical modification of naturally occurring compounds. An estimated 33%, however, are made entirely in the laboratory and have no relatives in nature.
>
> > [!figure] FIGURE 5.18
> > ![[ch05-099.webp|324]]
> > The S enantiomer of ibuprofen soothes the aches and pains of athletic injuries much more effectively than the R enantiomer. (credit: “World Athletic Championships 2007 in Osaka” by Eckhard Pecher/Wikimedia Commons, CC BY 2.5)
>
> Those drugs that come from natural sources, either directly or after laboratory modification, are usually chiral and are generally found only as a single enantiomer rather than as a racemate. Penicillin V, for example, an antibiotic isolated from the Penicillium mold, has the 2S,5R,6R configuration. Its enantiomer, which does not occur naturally but can be made in the laboratory, has no antibiotic activity.
>
> ![[ch05-100.webp|274]]
>
> In contrast to drugs from natural sources, drugs that are made entirely in the laboratory are either achiral or, if chiral, are often produced and sold as racemates. Ibuprofen, for example, has one chirality center and is sold commercially under such trade names as Advil, Nuprin, and Motrin as a 50 : 50 mixture of R and S. It turns out, however, that only the S enantiomer is active as an analgesic and anti-inflammatory agent. The R enantiomer of ibuprofen is inactive, although it is slowly converted in the body to the active S form.
>
> ![[ch05-102.webp|284]]
>
> Not only is it chemically wasteful to synthesize and administer an enantiomer that does not serve the intended purpose, many instances are now known where the presence of the “wrong” enantiomer in a racemic mixture either affects the body’s ability to utilize the “right” enantiomer or has unintended pharmacological effects of its own. The presence of (R)-ibuprofen in the racemic mixture, for instance, slows the rate at which the S enantiomer takes effect in the body, from 12 minutes to 38 minutes.
>
> To get around this problem, pharmaceutical companies attempt to devise methods of enantioselective synthesis, which allow them to prepare only a single enantiomer rather than a racemic mixture. Viable methods have been developed for the preparation of (S)-ibuprofen, which is marketed in Europe. We’ll look further into enantioselective synthesis in the Chapter 19 Chemistry Matters.


## Key Terms

[[05 Definitions#absolute configuration|absolute configuration]], [[05 Definitions#achiral|achiral]], [[05 Definitions#Cahn–Ingold–Prelog rules|Cahn–Ingold–Prelog rules]], [[05 Definitions#chiral|chiral]], [[05 Definitions#chiral environment|chiral environment]], [[05 Definitions#chirality center|chirality center]], [[05 Definitions#configuration|configuration]], [[05 Definitions#dextrorotatory|dextrorotatory]], [[05 Definitions#diastereomer|diastereomer]], [[05 Definitions#enantiomer|enantiomer]], [[05 Definitions#epimer|epimer]], [[05 Definitions#levorotatory|levorotatory]], [[05 Definitions#meso compound|meso compound]], [[05 Definitions#optically active|optically active]], [[05 Definitions#pro-R configuration|pro-R configuration]], [[05 Definitions#pro-S configuration|pro-S configuration]], [[05 Definitions#prochiral|prochiral]], [[05 Definitions#prochirality center|prochirality center]], [[05 Definitions#R configuration|R configuration]], [[05 Definitions#racemate|racemate]], [[05 Definitions#Re face|Re face]], [[05 Definitions#resolution|resolution]], [[05 Definitions#S configuration|S configuration]], [[05 Definitions#Si face|Si face]], [[05 Definitions#specific rotation, [ α ]D|specific rotation, [ α ]D]]


## Summary

In this chapter, we’ve looked at some of the causes and consequences of molecular handedness—a topic of particular importance in understanding biological chemistry. The subject can be a bit complex but is so important that it’s worthwhile spending time to become familiar with it.

An object or molecule that is not superimposable on its mirror image is said to be **chiral**, meaning “handed.” A chiral molecule is one that does not have a plane of symmetry cutting through it so that one half is a mirror image of the other half. The most common cause of chirality in organic molecules is the presence of a tetrahedral, sp<sup>3</sup>-hybridized carbon atom bonded to four different groups—a so-called **chirality center**. Chiral compounds can exist as a pair of nonsuperimposable mirror-image stereoisomers called **enantiomers**. Enantiomers are identical in all physical properties except for the direction in which they rotate plane-polarized light. The stereochemical **configuration** of a chirality center can be specified as either **R** (rectus) or **S** (sinister) by using the **Cahn–Ingold–Prelog rules**. First rank the four substituents on the chiral carbon atom, and then orient the molecule so that the lowest-ranked group points directly back. If a curved arrow drawn in the direction of decreasing rank (1 → 2 → 3) for the remaining three groups is clockwise, the chirality center has the R configuration. If the direction is counterclockwise, the chirality center has the S configuration.

Some molecules have more than one chirality center. **Enantiomers** have opposite configuration at all chirality centers, whereas **diastereomers** have the same configuration in at least one center but opposite configurations at the others. **Epimers** are diastereomers that differ in configuration at only one chirality center. A compound with n chirality centers can have a maximum of 2<sup>n</sup> stereoisomers.

A **meso compound** contains a chirality center but is achiral overall because it has a plane of symmetry. Racemic mixtures, or **racemates**, are 50 : 50 mixtures of (+) and (−) enantiomers. Racemates and individual diastereomers differ in their physical properties, such as solubility, melting point, and boiling point.

A molecule is **prochiral** if it can be converted from achiral to chiral in a single chemical step. A prochiral sp<sup>2</sup>-hybridized atom has two faces, described as either **Re** or **Si**. An sp<sup>3</sup>-hybridized atom is a **prochirality** **center** if, by changing one of its attached atoms, a chirality center results. The atom whose replacement leads to an R chirality center is **pro-R,** and the atom whose replacement leads to an S chirality center is **pro-S.**


---
End-of-chapter problems are in [[05 Practice Questions]].


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 5})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 5, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
