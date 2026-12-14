# Bio-inspired cognitive navigation for robots

**Review article** · *Nature Reviews Electrical Engineering* **3**(6), 368–380 (2026)<br>
Published online 22 May 2026 · [doi:10.1038/s44287-026-00294-7](https://doi.org/10.1038/s44287-026-00294-7)

[**Download PDF ↓**](https://raw.githubusercontent.com/bruz-z/bio-inspired-cognitive-navigation-for-robots/main/Bio-inspired-cognitive-navigation-for-robots.pdf) · [Read PDF](Bio-inspired-cognitive-navigation-for-robots.pdf) · [**Article homepage**](https://bruz-z.github.io/bio-inspired-cognitive-navigation-for-robots/) · [ResearchGate](https://www.researchgate.net/publication/405167885_Bio-inspired_cognitive_navigation_for_robots) · [Journal article](https://www.nature.com/articles/s44287-026-00294-7) · [BibTeX](citation.bib) · [RIS](citation.ris)

**How can a robot use spatial memory to find a detour when a familiar route is blocked?**

<p align="center">
  <a href="https://bruz-z.github.io/bio-inspired-cognitive-navigation-for-robots/#spatial-codes"><img src="assets/cognitive-navigation.jpg" width="430" alt="An orange path links a neuron, a pattern of grid cell firing fields and a wheeled robot."></a><br>
  <sub>AI-generated concept illustration · <a href="https://bruz-z.github.io/bio-inspired-cognitive-navigation-for-robots/#spatial-codes">Explore the spatial coding demonstration</a></sub>
</p>

[Framework](#from-biology-to-robotics) · [Spatial codes](#spatial-codes) · [Maps](#five-ways-to-map-a-space) · [Benchmarks](#benchmarks) · [References](https://bruz-z.github.io/bio-inspired-cognitive-navigation-for-robots/references.html) · [Abstract](#abstract) · [Citation](#citation)

## Authors

[Zhaotie Hao](https://orcid.org/0009-0009-4181-5453) (郝肇铁)<sup>1</sup>, [Bin Guo](https://orcid.org/0000-0001-6097-2467) (郭斌)<sup>1</sup>, [Yasan Ding](https://orcid.org/0000-0001-9051-5865) (丁亚三)<sup>1</sup>, [Linwei Li](https://orcid.org/0009-0000-1577-0516) (李林炜)<sup>1</sup>,<br>
[Shiqi Liu](https://orcid.org/0009-0009-3382-4114) (刘士琦)<sup>1</sup>, [Tingting Gao](https://orcid.org/0009-0006-3241-6627) (高婷婷)<sup>1</sup>, [Sicong Liu](https://orcid.org/0000-0003-4402-1260) (刘思聪)<sup>1</sup> & [Zhiwen Yu](https://orcid.org/0000-0002-9905-3238) (於志文)<sup>1,2</sup>

¹ School of Computer Science, Northwestern Polytechnical University, Xi’an, China<br>
² Harbin Engineering University, Harbin, China

## From biology to robotics

*Reading guide to [the review](https://doi.org/10.1038/s44287-026-00294-7), pp. 369–375, Fig. 3*

Imagine a robot returning to a charging dock. A trolley now blocks the corridor it used yesterday. Stopping short of the trolley is a local decision. Deciding whether another corridor leads to the dock calls for a memory of how places connect.

The review connects four features of biological navigation to decisions a robot makes along the way.

| Function | Biological principle | In a robot |
|---|---|---|
| **Localization**<br>Where am I? | Path integration tracks position from movement and turns. Recognizing a familiar landmark helps correct the drift that builds up along the way. | A robot combines wheel or inertial measurements with a camera view. Recognizing a doorway can correct its estimated position after a long turn. |
| **Cognitive maps**<br>What connects to what? | The hippocampus and entorhinal cortex help represent spatial relationships at several scales. Predictive maps also encode which places are likely to come next. | A robot can represent the doorway as a link between rooms. A learned prediction of which places lie ahead can help it evaluate a detour. |
| **Memory**<br>What is worth keeping? | An unexpected event can trigger replay of a past experience. Over time, recurring patterns across episodes can become more general knowledge. | A robot could store a distinctive junction and retrieve it on a later trip. It still has to distinguish a temporary obstruction from a lasting change to the building. |
| **Planning**<br>Which decision comes first? | People can plan a route through a building and adjust their steps to avoid obstacles along the way. | A global planner selects the next corridor. A local controller steers through the doorway and responds to people crossing the path. |

## Spatial codes

Different neurons encode different aspects of a journey. A hippocampal place cell may respond strongly near one location. An entorhinal grid cell responds at multiple locations arranged in a repeating pattern. A head direction cell responds most strongly when the head points in a particular direction.

| Place cell | Grid cell | Head direction cell |
|:---:|:---:|:---:|
| <img src="assets/place.svg" width="175" alt="One field at a particular location"> | <img src="assets/grid.svg" width="175" alt="Fields on a triangular lattice"> | <img src="assets/heading.svg" width="175" alt="Polar curve peaking towards the northeast"> |
| One preferred area | Repeated locations | One preferred heading |

[**Move between two locations or turn in place in the interactive example**](https://bruz-z.github.io/bio-inspired-cognitive-navigation-for-robots/#spatial-codes)

Two locations can produce the same response in one grid cell. The place cell in this example distinguishes them. Turning in place changes only the head direction response in this simplified model.

<details>
<summary>How the illustrative model works</summary>

The three diagrams illustrate the concepts in Box 1 on p. 371. We use synthetic response curves for this website. There are no measured firing rates in this demonstration.

- The square arena runs from 0 to 100 along each axis. The place response is a Gaussian centred at (32, 50), with a standard deviation of 11.5 units.
- Grid fields lie on a triangular lattice with spacing 36. The response depends on the distance to the nearest peak, with a Gaussian width of 5.4 units.
- Heading is measured clockwise from north. A circular tuning curve peaks at 45°. The display reports each response as a percentage of its own peak.

[Inspect the model and controls](spatial-codes.js)

</details>

## Five ways to map a space

The same detour calls for different kinds of spatial knowledge. These examples explain the trade-offs in Table 1 on p. 374.

| Map | Practical question | Trade-off |
|---|---|---|
| Metric | Will the robot fit through the gap? | Distances and angles support precise motion. Keeping that detail across a large building takes space and computation. |
| Topological | Which corridors connect? | A graph of connections scales to many rooms, but an edge alone says little about clearance. |
| Hybrid | How can a route span several floors? | A graph links local metric maps. The robot must keep both levels consistent. |
| Semantic | Where is the charging dock? | Labels give places and objects meaning. Detecting and updating those labels adds processing time. |
| Implicit | What might the robot see after a turn? | A network can learn a compact spatial code from experience. Its predictions depend on training data and can be difficult to interpret. |

## Deployment

**On-board sensing.** An event camera reports local changes in brightness as they occur. A spiking network can process those events as they arrive, saving work when little changes. The practical test is whether the whole robot can recognize a place or dodge an obstacle within its power and latency limits.

**One robot.** Moving from a familiar building to a new site tests which parts of perception, planning and control transfer. A robot may recognize the same kind of doorway yet need a different approach on uneven ground.

**A team of robots.** Robots exploring a tunnel may have only intermittent contact. Two robots that see the same junction from opposite ends must reconcile their frames of reference before either can use the other’s directions.

## Benchmarks

The review highlights five ways to test navigation (Table 2, p. 376). Each benchmark isolates a different capability, so a high score on one task leaves others untested.

| Benchmark | Skill | Example question |
|---|---|---|
| [LaMAR](https://lamar.ethz.ch/) | Localization | Can a camera be located in a previously mapped scene? |
| [360BEV](https://doi.org/10.1109/WACV57701.2024.00044) | Mapping | How well does a panorama recover a labelled overhead view of a room? |
| [OpenEQA](https://open-eqa.github.io/) | Memory | Can an agent answer a question about something it saw earlier? |
| [ObjectNav](https://aihabitat.org/challenge/2022/) | Planning | Can the robot reach an object of a requested category by an efficient route? |
| [ReMRoC](https://github.com/boschresearch/remroc) | Coordination | How reliably can several robots reach their goals in a space shared with people? |

## Open questions

**Richer maps.** How can a map represent the width of a doorway, what lies beyond it and when people are likely to pass through it?

**Transfer across robots.** What can a larger robot reuse from a smaller robot’s experience if the two have different sensors and cannot fit through the same gaps?

**Spatial reasoning.** Can a foundation model predict the view after a turn and revise its plan when the actual view differs from that prediction?

## Further reading

- **Cognitive maps** · [What Is a Cognitive Map? Organizing Knowledge for Flexible Behavior](https://doi.org/10.1016/j.neuron.2018.10.002) (ref. 6)
- **Predictive coding** · [The hippocampus as a predictive map](https://doi.org/10.1038/nn.4650) (ref. 43)
- **Memory** · [A generative model of memory construction and consolidation](https://doi.org/10.1038/s41562-023-01799-z) (ref. 11)
- **Artificial agents** · [Vector-based navigation using grid-like representations in artificial agents](https://doi.org/10.1038/s41586-018-0102-6) (ref. 79)
- **Neuromorphic systems** · [A compact neuromorphic system for ultra–energy-efficient, on-device robot localization](https://doi.org/10.1126/scirobotics.ads3968) (ref. 107)

[**Search all 137 references**](https://bruz-z.github.io/bio-inspired-cognitive-navigation-for-robots/references.html) · [Browse the reference list on GitHub](references.csv) · [Download the CSV](https://bruz-z.github.io/bio-inspired-cognitive-navigation-for-robots/references.csv)

The reference index preserves the numbering and cited years of the review. Each entry links to the original work. Titles and first authors follow the records for individual works in [Crossref](https://api.crossref.org/works/10.1038/s44287-026-00294-7), DataCite or the linked source.

## Abstract

Animals navigate unfamiliar environments for hours on minimal energy, yet current robotic navigation systems — whether model-based or data-driven — struggle to generalize, operate within tight energy budgets or respond rapidly enough to changing conditions. These shortcomings reflect a fundamental absence: robots lack the integrated cognitive architecture that underpins biological navigation. This Review examines how biological principles can close this gap, showing that cognitive maps, adaptive memory and hierarchical planning translate into robotic architectures capable of flexible, energy-efficient navigation, and evaluates real-world deployment, including low-power neuromorphic implementations. Bridging biology and engineering will require advances in spatial representation, knowledge use and spatial reasoning, together with sustained interdisciplinary collaboration.

[**Download the full article**](https://raw.githubusercontent.com/bruz-z/bio-inspired-cognitive-navigation-for-robots/main/Bio-inspired-cognitive-navigation-for-robots.pdf) · PDF · 13 pages · 1.4 MB · © Springer Nature Limited 2026

## Citation

Hao, Z. et al. Bio-inspired cognitive navigation for robots. *Nat. Rev. Electr. Eng.* **3**, 368–380 (2026). [https://doi.org/10.1038/s44287-026-00294-7](https://doi.org/10.1038/s44287-026-00294-7)

```bibtex
@article{Hao2026BioInspired,
  author  = {Hao, Zhaotie and
            Guo, Bin and
            Ding, Yasan and
            Li, Linwei and
            Liu, Shiqi and
            Gao, Tingting and
            Liu, Sicong and
            Yu, Zhiwen},
  title   = {Bio-inspired cognitive navigation for robots},
  journal = {Nature Reviews Electrical Engineering},
  year    = {2026},
  volume  = {3},
  number  = {6},
  pages   = {368--380},
  doi     = {10.1038/s44287-026-00294-7},
  url     = {https://doi.org/10.1038/s44287-026-00294-7}
}
```
