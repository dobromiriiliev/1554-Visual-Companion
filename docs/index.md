# MATH 1554 Visual Companion

I built **42 Manim scenes** to follow the first chapter of linear algebra at Georgia Tech. Each section pairs a question about geometry with a scene you can render from the command line.

[Chapter 1](chapter01/index.md) · [Scene catalog](reference/scene-catalog.md) · [Installation](getting-started.md) · [Portfolio](https://dobromiriiliev.github.io/#project-companion)

## Try a shear

What happens to the point **(1, 2)** when a matrix adds a multiple of the height to the horizontal position? Change the shear factor and follow the gold point. The base of the square stays on the x-axis.

<div id="shear-demo">
  <img src="visuals/shear.svg" alt="A horizontal shear moves the point (1, 2) to (3, 2) while the base of the square remains fixed.">
</div>

At a factor of 1, the top moves two units to the right. The base and height both stay at two units, so the area stays at four square units. The [transformation scenes](chapter01/01-08-linear-transformations.md) show how the same rule moves the entire grid.

## Pick a starting point

| Question | Section |
| --- | --- |
| Where do the equations hold at the same time? | [1.1 · Systems](chapter01/01-01-systems-of-linear-equations.md) |
| What stays the same after a row operation? | [1.2 · Row reduction](chapter01/01-02-row-reduction-and-echelon-forms.md) |
| Which points can two vectors reach? | [1.3 · Vector equations](chapter01/01-03-vector-equations.md) |
| How do the columns of A combine to give Ax? | [1.4 · Matrix equations](chapter01/01-04-matrix-equation.md) |
| What does a free variable look like? | [1.5 · Solution sets](chapter01/01-05-solution-sets.md) |
| When can I remove a vector without changing the span? | [1.7 · Linear independence](chapter01/01-07-linear-independence.md) |
| Where does the matrix send the basis vectors? | [1.8 · Linear transformations](chapter01/01-08-linear-transformations.md) |

## Render the example

After [setting up Manim](getting-started.md), run this from the repository root.

```bash
math1554-render --section 1.8 --scene ShearTransformation --quality low --preview
```

[Student guide](for-students.md) · [Teaching guide](for-educators.md) · [Contributing](contributing.md)

This is an independent project. It is not affiliated with Georgia Tech, 3Blue1Brown or the Manim Community. See [licensing and attribution](licensing-and-attribution.md).
