# MATH 1554 Visual Companion

I built **42 animations** in Python and Manim for the first chapter of Georgia Tech’s linear algebra course. A command-line renderer lets students and instructors choose an example by section and scene name, from solving linear systems to transforming an entire grid.

[**Try a shear**](https://dobromiriiliev.github.io/1554-Visual-Companion/#try-a-shear) · [All 42 scenes](https://dobromiriiliev.github.io/1554-Visual-Companion/reference/scene-catalog/) · [Render locally](#render-a-scene) · [Portfolio](https://dobromiriiliev.github.io/#project-companion)

[![A horizontal shear moves the upper right corner of a square from (1, 2) to (3, 2) and leaves the base in place.](docs/visuals/shear.svg)](src/math1554_visuals/chapter01/section_01_08_linear_transformations/scenes.py)

In [`ShearTransformation`](src/math1554_visuals/chapter01/section_01_08_linear_transformations/scenes.py), every point moves horizontally by its height. The top right corner slides from **(1, 2) to (3, 2)**. The base stays fixed, so the square becomes a parallelogram with the same area.

## From course notes to animation

The [course map](course_map.yaml) groups scenes by section. The [catalog](src/math1554_visuals/catalog.py) connects each scene name to its Python file, and the [command-line tool](src/math1554_visuals/cli.py) passes the selected scene and quality setting to Manim. [Catalog tests](tests/test_catalog.py) check that all 42 scenes have distinct names and a description.

## Render a scene

Use Python 3.11 or newer, FFmpeg and a TeX installation for the equations. The [setup guide](docs/getting-started.md) covers native dependencies and Windows activation.

```bash
git clone https://github.com/dobromiriiliev/1554-Visual-Companion.git
cd 1554-Visual-Companion
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -e '.[dev]'
python scripts/doctor.py
math1554-render --section 1.8 --scene ShearTransformation --quality low --preview
```

The last command opens a video from `media/videos/`. Omit `--preview` when rendering in a terminal without a display. Run `math1554-scenes` for the full list of scene names.

## Chapter 1 scene catalog

| Section | Question to try | Scene |
| --- | --- | --- |
| [1.1 · Linear systems](docs/chapter01/01-01-systems-of-linear-equations.md) | When do two equations describe the same line? | `SolutionCountCases` |
| [1.2 · Row reduction](docs/chapter01/01-02-row-reduction-and-echelon-forms.md) | Which variables can I choose freely? | `PivotAndFreeVariables` |
| [1.3 · Vectors](docs/chapter01/01-03-vector-equations.md) | When can two vectors reach every point in the plane? | `SpanOfTwoVectors` |
| [1.4 · Matrix equations](docs/chapter01/01-04-matrix-equation.md) | How do the columns of A combine to make Ax? | `MatrixVectorAsColumnCombination` |
| [1.5 · Solution sets](docs/chapter01/01-05-solution-sets.md) | How does a free variable give a direction? | `FreeVariableCreatesDirection` |
| [1.7 · Independence](docs/chapter01/01-07-linear-independence.md) | When is a vector redundant? | `IndependentVsDependent2D` |
| [1.8 · Transformations](docs/chapter01/01-08-linear-transformations.md) | Where do the basis vectors go? | `BasisVectorsDetermineTransformation` |

The [student guide](docs/for-students.md) and [teaching guide](docs/for-educators.md) suggest ways to use them alongside the notes.

## Contributing

Start with the [scene authoring guide](docs/scene-authoring.md) and [review rubric](docs/development/review-rubric.md). Run `python -m pytest` and `python scripts/validate_repository.py` before submitting a change. For a local documentation preview, install `python -m pip install -e '.[docs]'` and run `mkdocs serve`.

[Contribution guide](CONTRIBUTING.md) · [Accessibility](docs/accessibility.md) · [Roadmap](ROADMAP.md) · [Command reference](docs/reference/commands.md)

## Attribution and license

This independent, course-synchronous project uses the public MATH 1554 notes to order its topics. The examples and animations are original and use Manim Community Edition. The project is not affiliated with or endorsed by Georgia Tech, the course authors, 3Blue1Brown, Grant Sanderson or the Manim Community.

[Attribution](ATTRIBUTION.md) · [MIT license](LICENSE) · [Citation](CITATION.cff) · [Dobromir Iliev](https://github.com/dobromiriiliev)

<!-- dobi-readme:v2 a87988560e3a8e3846245623b534e91415e624f9 355985a5bc4df01d430cf6c0df6363c06ae564a8ea5e522315bdac9519124ff4 -->

## Feature walkthrough

What happens when I ask for a preview of the shear in section 1.8? The command-line tool finds the Python scene, passes it to Manim and opens the rendered video.

[Render command](src/math1554_visuals/cli.py) · [Scene catalog](src/math1554_visuals/catalog.py) · [Shear scene](src/math1554_visuals/chapter01/section_01_08_linear_transformations/scenes.py) · [Portfolio](https://dobromiriiliev.github.io/)

[![The renderer looks up ShearTransformation, uses the low-quality preview flags and opens the resulting movie.](docs/visuals/feature-guide.svg)](src/math1554_visuals/cli.py)

For a quick check, I use low quality and preview mode. Changing the quality affects the render. The transformation stays the same.

### How it works

**Look up the scene** · The section number and class name identify the Python source file. The tool adds that path and the class name to the Manim command.

**Watch one point** · The matrix sends (x, y) to (x + y, y). A point at (1, 2) slides to (3, 2), while every point on the horizontal axis stays put.

<!-- /dobi-readme -->
