# Bio-inspired cognitive navigation for robots

**Review article** · *Nature Reviews Electrical Engineering* **3**(6), 368–380 (2026)<br>
Published online 22 May 2026 · [doi:10.1038/s44287-026-00294-7](https://doi.org/10.1038/s44287-026-00294-7)

[**Download PDF ↓**](https://raw.githubusercontent.com/bruz-z/bio-inspired-cognitive-navigation-for-robots/main/Bio-inspired-cognitive-navigation-for-robots.pdf) · [Read PDF](Bio-inspired-cognitive-navigation-for-robots.pdf) · [**Article homepage**](https://bruz-z.github.io/bio-inspired-cognitive-navigation-for-robots/) · [ResearchGate](https://www.researchgate.net/publication/405167885_Bio-inspired_cognitive_navigation_for_robots) · [Journal article](https://www.nature.com/articles/s44287-026-00294-7) · [BibTeX](citation.bib) · [RIS](citation.ris)

[Zhaotie Hao](https://orcid.org/0009-0009-4181-5453) (郝肇铁)<sup>1</sup>, [Bin Guo](https://orcid.org/0000-0001-6097-2467) (郭斌)<sup>1</sup>, [Yasan Ding](https://orcid.org/0000-0001-9051-5865) (丁亚三)<sup>1</sup>, [Linwei Li](https://orcid.org/0009-0000-1577-0516) (李林炜)<sup>1</sup>,<br>
[Shiqi Liu](https://orcid.org/0009-0009-3382-4114) (刘士琦)<sup>1</sup>, [Tingting Gao](https://orcid.org/0009-0006-3241-6627) (高婷婷)<sup>1</sup>, [Sicong Liu](https://orcid.org/0000-0003-4402-1260) (刘思聪)<sup>1</sup> & [Zhiwen Yu](https://orcid.org/0000-0002-9905-3238) (於志文)<sup>1,2</sup>

¹ School of Computer Science, Northwestern Polytechnical University, Xi’an, China<br>
² Harbin Engineering University, Harbin, China

## Abstract

Animals navigate unfamiliar environments for hours on minimal energy, yet current robotic navigation systems — whether model-based or data-driven — struggle to generalize, operate within tight energy budgets or respond rapidly enough to changing conditions. These shortcomings reflect a fundamental absence: robots lack the integrated cognitive architecture that underpins biological navigation. This Review examines how biological principles can close this gap, showing that cognitive maps, adaptive memory and hierarchical planning translate into robotic architectures capable of flexible, energy-efficient navigation, and evaluates real-world deployment, including low-power neuromorphic implementations. Bridging biology and engineering will require advances in spatial representation, knowledge use and spatial reasoning, together with sustained interdisciplinary collaboration.

[Abstract](#abstract) · [Framework](#from-biology-to-robotics) · [Maps](#five-ways-to-map-a-space) · [Deployment](#deployment) · [Benchmarks](#benchmarks) · [Open questions](#open-questions) · [Citation](#citation) · [References](#references)

## From biology to robotics

*Reading guide to [the review](https://doi.org/10.1038/s44287-026-00294-7), pp. 369–375, Fig. 3*

**How can a robot use spatial memory to find a detour when a familiar route is blocked?**

Imagine a robot returning to a charging dock. A trolley now blocks the corridor it used yesterday. Stopping short of the trolley is a local decision. Deciding whether another corridor leads to the dock calls for a memory of how places connect.

<p align="center">
  <img src="assets/cognitive-navigation.jpg" width="330" alt="An orange path links a neuron, a pattern of grid cell firing fields and a wheeled robot."><br>
  <sub>AI-generated concept illustration</sub>
</p>

| Function | Biological principle | In a robot |
|---|---|---|
| **Localization**<br>Where am I? | Path integration tracks position from movement and turns. Recognizing a familiar landmark helps correct the drift that builds up along the way. | A robot combines wheel or inertial measurements with a camera view. Recognizing a doorway can correct its estimated position after a long turn. |
| **Cognitive maps**<br>What connects to what? | The hippocampus and entorhinal cortex help represent spatial relationships at several scales. Predictive maps also encode which places are likely to come next. | A robot can represent the doorway as a link between rooms. A learned prediction of which places lie ahead can help it evaluate a detour. |
| **Memory**<br>What is worth keeping? | An unexpected event can trigger replay of a past experience. Over time, recurring patterns across episodes can become more general knowledge. | A robot could store a distinctive junction and retrieve it on a later trip. It still has to distinguish a temporary obstruction from a lasting change to the building. |
| **Planning**<br>Which decision comes first? | People can plan a route through a building and adjust their steps to avoid obstacles along the way. | A global planner selects the next corridor. A local controller steers through the doorway and responds to people crossing the path. |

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

[**Download the full article**](https://raw.githubusercontent.com/bruz-z/bio-inspired-cognitive-navigation-for-robots/main/Bio-inspired-cognitive-navigation-for-robots.pdf) · PDF · 13 pages · 1.4 MB · © Springer Nature Limited 2026

## References

<details>
<summary>All 137 references in citation order</summary>

1. Wang, J. et al. [OpenBench: A New Benchmark and Baseline for Semantic Navigation in Smart Logistics](<https://doi.org/10.1109/ICRA55743.2025.11127476>). *ICRA, 16202–16208* (2025).
2. Cadena, C. et al. [Past, Present, and Future of Simultaneous Localization and Mapping: Toward the Robust-Perception Age](<https://doi.org/10.1109/TRO.2016.2624754>). *IEEE Transactions on Robotics 32, 1309–1332* (2016).
3. Novo, A., Lobon, F., Garcia de Marina, H., Romero, S. & Barranco, F. [Neuromorphic Perception and Navigation for Mobile Robots: A Review](<https://doi.org/10.1145/3656469>). *ACM Computing Surveys 56, 1–37* (2024).
4. Humblot-Renaux, G., Marchegiani, L., Moeslund, T. B. & Gade, R. [Navigation-Oriented Scene Understanding for Robotic Autonomy: Learning to Segment Driveability in Egocentric Images](<https://doi.org/10.1109/LRA.2022.3144491>). *IEEE Robotics and Automation Letters 7, 2913–2920* (2022).
5. Shao, H. et al. [LMDrive: Closed-Loop End-to-End Driving with Large Language Models](<https://doi.org/10.1109/CVPR52733.2024.01432>). *CVPR, 15120–15130* (2024).
6. Behrens, T. E. J. et al. [What Is a Cognitive Map? Organizing Knowledge for Flexible Behavior](<https://doi.org/10.1016/j.neuron.2018.10.002>). *Neuron 100, 490–509* (2018).
7. Miller, A. M. P. et al. [Emergence of a predictive model in the hippocampus](<https://doi.org/10.1016/j.neuron.2023.03.011>). *Neuron 111, 1952–1965.e5* (2023).
8. Vollan, A. Z., Gardner, R. J., Moser, M.-B. & Moser, E. I. [Left–right-alternating theta sweeps in entorhinal–hippocampal maps of space](<https://doi.org/10.1038/s41586-024-08527-1>). *Nature 639, 995–1005* (2025).
9. Aronov, D., Nevers, R. & Tank, D. W. [Mapping of a non-spatial dimension by the hippocampal–entorhinal circuit](<https://doi.org/10.1038/nature21692>). *Nature 543, 719–722* (2017).
10. Sun, W., Advani, M., Spruston, N., Saxe, A. & Fitzgerald, J. E. [Organizing memories for generalization in complementary learning systems](<https://doi.org/10.1038/s41593-023-01382-9>). *Nature Neuroscience 26, 1438–1448* (2023).
11. Spens, E. & Burgess, N. [A generative model of memory construction and consolidation](<https://doi.org/10.1038/s41562-023-01799-z>). *Nature Human Behaviour 8, 526–543* (2024).
12. Liu, J. et al. [Multi-scale goal distance representations in human hippocampus during virtual spatial navigation](<https://doi.org/10.1016/j.cub.2023.04.033>). *Current Biology 33, 2024–2033.e3* (2023).
13. Wolf, H. [Toward the vector map in insect navigation](<https://doi.org/10.1073/pnas.2413202121>). *Proceedings of the National Academy of Sciences 121, e2413202121* (2024).
14. O'Keefe, J. & Dostrovsky, J. [The hippocampus as a spatial map. Preliminary evidence from unit activity in the freely-moving rat](<https://doi.org/10.1016/0006-8993(71)90358-1>). *Brain Research 34, 171–175* (1971).
15. Wolbers, T. & Hegarty, M. [What determines our navigational abilities?](<https://doi.org/10.1016/j.tics.2010.01.001>) *Trends in Cognitive Sciences 14, 138–146* (2010).
16. Chandra, S., Sharma, S., Chaudhuri, R. & Fiete, I. [Episodic and associative memory from spatial scaffolds in the hippocampus](<https://doi.org/10.1038/s41586-024-08392-y>). *Nature 638, 739–751* (2025).
17. Miller, A. M. P., Vedder, L. C., Law, L. M. & Smith, D. M. [Cues, context, and long-term memory: the role of the retrosplenial cortex in spatial cognition](<https://doi.org/10.3389/fnhum.2014.00586>). *Frontiers in Human Neuroscience 8, 586* (2014).
18. Brunec, I. K. & Momennejad, I. [Predictive Representations in Hippocampal and Prefrontal Hierarchies](<https://doi.org/10.1523/JNEUROSCI.1327-21.2021>). *The Journal of Neuroscience 42, 299–312* (2022).
19. Tranzatto, M. et al. [CERBERUS in the DARPA Subterranean Challenge](<https://doi.org/10.1126/scirobotics.abp9742>). *Science Robotics 7, eabp9742* (2022).
20. Arm, P. et al. [Scientific exploration of challenging planetary analog environments with a team of legged robots](<https://doi.org/10.1126/scirobotics.ade9548>). *Science Robotics 8, eade9548* (2023).
21. Clark, B. J., Simmons, C. M., Berkowitz, L. E. & Wilber, A. A. [The retrosplenial-parietal network and reference frame coordination for spatial navigation](<https://doi.org/10.1037/bne0000260>). *Behavioral Neuroscience 132, 416–429* (2018).
22. Knierim, J. J. & Hamilton, D. A. [Framing Spatial Cognition: Neural Representations of Proximal and Distal Frames of Reference and Their Roles in Navigation](<https://doi.org/10.1152/physrev.00021.2010>). *Physiological Reviews 91, 1245–1279* (2011).
23. Jacob, P.-Y., Poucet, B., Liberge, M., Save, E. & Sargolini, F. [Vestibular control of entorhinal cortex activity in spatial navigation](<https://doi.org/10.3389/fnint.2014.00038>). *Frontiers in Integrative Neuroscience 8, 38* (2014).
24. Poulter, S., Hartley, T. & Lever, C. [The Neurobiology of Mammalian Navigation](<https://doi.org/10.1016/j.cub.2018.05.050>). *Current Biology 28, R1023–R1042* (2018).
25. Smith, P. F. [Vestibular-hippocampal interactions](<https://doi.org/10.1002/(SICI)1098-1063(1997)7:5%3C465::AID-HIPO3%3E3.0.CO;2-G>). *Hippocampus 7, 465–471* (1997).
26. Taube, J. S. [The Head Direction Signal: Origins and Sensory-Motor Integration](<https://doi.org/10.1146/annurev.neuro.29.051605.112854>). *Annual Review of Neuroscience 30, 181–207* (2007).
27. McNaughton, B. L., Battaglia, F. P., Jensen, O., Moser, E. I. & Moser, M.-B. [Path integration and the neural basis of the 'cognitive map'](<https://doi.org/10.1038/nrn1932>). *Nature Reviews Neuroscience 7, 663–678* (2006).
28. Epstein, R. A., Patai, E. Z., Julian, J. B. & Spiers, H. J. [The cognitive map in humans: spatial navigation and beyond](<https://doi.org/10.1038/nn.4656>). *Nature Neuroscience 20, 1504–1513* (2017).
29. DiCarlo, J. J., Zoccolan, D. & Rust, N. C. [How Does the Brain Solve Visual Object Recognition?](<https://doi.org/10.1016/j.neuron.2012.01.010>) *Neuron 73, 415–434* (2012).
30. Peer, M., Brunec, I. K., Newcombe, N. S. & Epstein, R. A. [Structuring Knowledge with Cognitive Maps and Cognitive Graphs](<https://doi.org/10.1016/j.tics.2020.10.004>). *Trends in Cognitive Sciences 25, 37–54* (2021).
31. Troiani, V., Stigliani, A., Smith, M. E. & Epstein, R. A. [Multiple Object Properties Drive Scene-Selective Regions](<https://doi.org/10.1093/cercor/bhs364>). *Cerebral Cortex 24, 883–897* (2014).
32. Cheng, K., Huttenlocher, J. & Newcombe, N. S. [25 years of research on the use of geometry in spatial reorientation: a current theoretical perspective](<https://doi.org/10.3758/s13423-013-0416-1>). *Psychonomic Bulletin &amp; Review 20, 1033–1054* (2013).
33. Krupic, J., Bauza, M., Burton, S., Barry, C. & O’Keefe, J. [Grid cell symmetry is shaped by environmental geometry](<https://doi.org/10.1038/nature14153>). *Nature 518, 232–235* (2015).
34. Collett, T. S. & Graham, P. [Animal Navigation: Path Integration, Visual Landmarks and Cognitive Maps](<https://doi.org/10.1016/j.cub.2004.06.013>). *Current Biology 14, R475–R477* (2004).
35. Basu, J. & Nagel, K. [Neural circuits for goal-directed navigation across species](<https://doi.org/10.1016/j.tins.2024.09.005>). *Trends in Neurosciences 47, 904–917* (2024).
36. Tolman, E. C. [Cognitive maps in rats and men](<https://doi.org/10.1037/h0061626>). *Psychological Review 55, 189–208* (1948).
37. Kuipers, B. [Modeling spatial knowledge](<https://www.sciencedirect.com/science/article/pii/S0364021378800032>). *Cognitive Science 2, 129–153* (1978).
38. Whittington, J. C. R., McCaffary, D., Bakermans, J. J. W. & Behrens, T. E. J. [How to build a cognitive map](<https://doi.org/10.1038/s41593-022-01153-y>). *Nature Neuroscience 25, 1257–1272* (2022).
39. O’Keefe, J. & Nadel, L. [The Hippocampus as a Cognitive Map](<https://discovery.ucl.ac.uk/id/eprint/10103569/>). *Oxford University Press* (1978).
40. Jacobs, L. F. & Schenk, F. [Unpacking the cognitive map: The parallel map theory of hippocampal function](<https://doi.org/10.1037/0033-295X.110.2.285>). *Psychological Review 110, 285–315* (2003).
41. Kjelstrup, K. B. et al. [Finite Scale of Spatial Representation in the Hippocampus](<https://doi.org/10.1126/science.1157086>). *Science 321, 140–143* (2008).
42. Geva-Sagiv, M., Las, L., Yovel, Y. & Ulanovsky, N. [Spatial cognition in bats and rats: from sensory acquisition to multiscale maps and navigation](<https://doi.org/10.1038/nrn3888>). *Nature Reviews Neuroscience 16, 94–108* (2015).
43. Stachenfeld, K. L., Botvinick, M. M. & Gershman, S. J. [The hippocampus as a predictive map](<https://doi.org/10.1038/nn.4650>). *Nature Neuroscience 20, 1643–1653* (2017).
44. Keysers, C., Silani, G. & Gazzola, V. [Predictive coding for the actions and emotions of others and its deficits in autism spectrum disorders](<https://doi.org/10.1016/j.neubiorev.2024.105877>). *Neuroscience &amp; Biobehavioral Reviews 167, 105877* (2024).
45. Alme, C. B. et al. [Place cells in the hippocampus: Eleven maps for eleven rooms](<https://doi.org/10.1073/pnas.1421056111>). *Proceedings of the National Academy of Sciences 111, 18428–18435* (2014).
46. Farzanfar, D., Spiers, H. J., Moscovitch, M. & Rosenbaum, R. S. [From cognitive maps to spatial schemas](<https://doi.org/10.1038/s41583-022-00655-9>). *Nature Reviews Neuroscience 24, 63–79* (2023).
47. Chater, N. & Vitányi, P. [Simplicity: a unifying principle in cognitive science?](<https://doi.org/10.1016/S1364-6613(02)00005-0>) *Trends in Cognitive Sciences 7, 19–22* (2003).
48. Tulving, E. [Elements of Episodic Memory](<https://www.ncbi.nlm.nih.gov/nlmcatalog/8411902>). *Oxford University Press* (1983).
49. Momennejad, I. [Learning Structures: Predictive Representations, Replay, and Generalization](<https://doi.org/10.1016/j.cobeha.2020.02.017>). *Current Opinion in Behavioral Sciences 32, 155–166* (2020).
50. Tse, D. et al. [Schemas and Memory Consolidation](<https://doi.org/10.1126/science.1135935>). *Science 316, 76–82* (2007).
51. Schiller, D. et al. [Memory and Space: Towards an Understanding of the Cognitive Map](<https://doi.org/10.1523/JNEUROSCI.2618-15.2015>). *The Journal of Neuroscience 35, 13904–13911* (2015).
52. Chateau-Laurent, H. & Alexandre, F. [Contextual Control of Hopfield Networks in a Hippocampal Model](<https://escholarship.org/uc/item/1bj4d35q>). *Proceedings of the Cognitive Science Society 46, 5392–5398* (2024).
53. Mattar, M. G. & Daw, N. D. [Prioritized memory access explains planning and hippocampal replay](<https://doi.org/10.1038/s41593-018-0232-z>). *Nature Neuroscience 21, 1609–1617* (2018).
54. Balaguer, J., Spiers, H., Hassabis, D. & Summerfield, C. [Neural Mechanisms of Hierarchical Planning in a Virtual Subway Network](<https://doi.org/10.1016/j.neuron.2016.03.037>). *Neuron 90, 893–903* (2016).
55. Gershman, S. J., Horvitz, E. J. & Tenenbaum, J. B. [Computational rationality: A converging paradigm for intelligence in brains, minds, and machines](<https://doi.org/10.1126/science.aac6076>). *Science 349, 273–278* (2015).
56. Courellis, H. S. et al. [Abstract representations emerge in human hippocampal neurons during inference](<https://doi.org/10.1038/s41586-024-07799-x>). *Nature 632, 841–849* (2024).
57. Park, S. A., Miller, D. S. & Boorman, E. D. [Inferences on a multidimensional social hierarchy use a grid-like code](<https://doi.org/10.1038/s41593-021-00916-3>). *Nature Neuroscience 24, 1292–1301* (2021).
58. Pezzulo, G., Parr, T. & Friston, K. [Active inference as a theory of sentient behavior](<https://doi.org/10.1016/j.biopsycho.2023.108741>). *Biological Psychology 186, 108741* (2024).
59. Bush, D., Barry, C., Manson, D. & Burgess, N. [Using Grid Cells for Navigation](<https://doi.org/10.1016/j.neuron.2015.07.006>). *Neuron 87, 507–520* (2015).
60. Byrne, P., Becker, S. & Burgess, N. [Remembering the past and imagining the future: A neural model of spatial memory and imagery](<https://doi.org/10.1037/0033-295X.114.2.340>). *Psychological Review 114, 340–375* (2007).
61. van Dijk, T., De Wagter, C. & de Croon, G. C. H. E. [Visual route following for tiny autonomous robots](<https://doi.org/10.1126/scirobotics.adk0310>). *Science Robotics 9, eadk0310* (2024).
62. Smith, R. C. & Cheeseman, P. [On the Representation and Estimation of Spatial Uncertainty](<https://doi.org/10.1177/027836498600500404>). *The International Journal of Robotics Research 5, 56–68* (1986).
63. Meng, X., Ratliff, N., Xiang, Y. & Fox, D. [Scaling Local Control to Large-Scale Topological Navigation](<https://doi.org/10.1109/ICRA40945.2020.9196644>). *ICRA, 672–678* (2020).
64. Shlezinger, N., Whang, J., Eldar, Y. C. & Dimakis, A. G. [Model-Based Deep Learning](<https://doi.org/10.1109/JPROC.2023.3247480>). *Proceedings of the IEEE 111, 465–499* (2023).
65. Cone, I. & Clopath, C. [Latent representations in hippocampal network model co-evolve with behavioral exploration of task structure](<https://doi.org/10.1038/s41467-024-44871-6>). *Nature Communications 15, 687* (2024).
66. Ma, K. et al. [Surgeon: Memory-Adaptive Fully Test-Time Adaptation via Dynamic Activation Sparsity](<https://doi.org/10.1109/CVPR52734.2025.02841>). *CVPR, 30514–30523* (2025).
67. Villacorta-Atienza, J. A. & Makarov, V. A. [Neural Network Architecture for Cognitive Navigation in Dynamic Environments](<https://doi.org/10.1109/TNNLS.2013.2271645>). *IEEE Transactions on Neural Networks and Learning Systems 24, 2075–2087* (2013).
68. Julian, J. B. & Doeller, C. F. [Remapping and realignment in the human hippocampal formation predict context-dependent spatial behavior](<https://doi.org/10.1038/s41593-021-00835-3>). *Nature Neuroscience 24, 863–872* (2021).
69. Quirk, G., Muller, R. & Kubie, J. [The firing of hippocampal place cells in the dark depends on the rat's recent experience](<https://doi.org/10.1523/JNEUROSCI.10-06-02008.1990>). *The Journal of Neuroscience 10, 2008–2017* (1990).
70. Samsonovich, A. & McNaughton, B. L. [Path Integration and Cognitive Mapping in a Continuous Attractor Neural Network Model](<https://doi.org/10.1523/JNEUROSCI.17-15-05900.1997>). *The Journal of Neuroscience 17, 5900–5920* (1997).
71. Joseph, T., Fischer, T. & Milford, M. [Trajectory Tracking via Multiscale Continuous Attractor Networks](<https://doi.org/10.1109/IROS55552.2023.10341938>). *IROS, 368–375* (2023).
72. Nister, D., Naroditsky, O. & Bergen, J. [Visual odometry](<https://doi.org/10.1109/CVPR.2004.1315094>). *CVPR, 652–659* (None).
73. Lowe, D. G. [Distinctive Image Features from Scale-Invariant Keypoints](<https://doi.org/10.1023/B:VISI.0000029664.99615.94>). *International Journal of Computer Vision 60, 91–110* (2004).
74. Zhu, L., Mangan, M. & Webb, B. [Neuromorphic sequence learning with an event camera on routes through vegetation](<https://doi.org/10.1126/scirobotics.adg3679>). *Science Robotics 8, eadg3679* (2023).
75. Dupeyroux, J., Serres, J. R. & Viollet, S. [AntBot: A six-legged walking robot able to home like desert ants in outdoor environments](<https://doi.org/10.1126/scirobotics.aau0307>). *Science Robotics 4, eaau0307* (2019).
76. Yu, F. et al. [Brain-inspired multimodal hybrid neural network for robot place recognition](<https://doi.org/10.1126/scirobotics.abm6996>). *Science Robotics 8, eabm6996* (2023).
77. Gornet, J. & Thomson, M. [Automated construction of cognitive maps with visual predictive coding](<https://doi.org/10.1038/s42256-024-00863-1>). *Nature Machine Intelligence 6, 820–833* (2024).
78. Gupta, S., Davidson, J., Levine, S., Sukthankar, R. & Malik, J. [Cognitive Mapping and Planning for Visual Navigation](<https://doi.org/10.1109/CVPR.2017.769>). *CVPR, 7272–7281* (2017).
79. Banino, A. et al. [Vector-based navigation using grid-like representations in artificial agents](<https://doi.org/10.1038/s41586-018-0102-6>). *Nature 557, 429–433* (2018).
80. Fang, C., Aronov, D., Abbott, L. & Mackevicius, E. L. [Neural learning rules for generating flexible predictions and computing the successor representation](<https://doi.org/10.7554/eLife.80680>). *eLife 12, e80680* (2023).
81. Neupane, S., Fiete, I. & Jazayeri, M. [Mental navigation in the primate entorhinal cortex](<https://doi.org/10.1038/s41586-024-07557-z>). *Nature 630, 704–711* (2024).
82. Wang, Z., Li, X., Yang, J., Liu, Y. & Jiang, S. [GridMM: Grid Memory Map for Vision-and-Language Navigation](<https://doi.org/10.1109/ICCV51070.2023.01432>). *ICCV, 15579–15590* (2023).
83. Zhai, A. J. & Wang, S. [PEANUT: Predicting and Navigating to Unseen Targets](<https://doi.org/10.1109/ICCV51070.2023.01003>). *ICCV, 10892–10901* (2023).
84. Savinov, N., Dosovitskiy, A. & Koltun, V. [Semi-parametric Topological Memory for Navigation](<https://arxiv.org/abs/1803.00653>). *ICLR* (2018).
85. Dai, Y., Peng, R., Li, S. & Chai, J. [Think, Act, and Ask: Open-World Interactive Personalized Robot Navigation](<https://doi.org/10.1109/ICRA57147.2024.10610178>). *ICRA, 3296–3303* (2024).
86. Yang, W., Wang, X., Farhadi, A., Gupta, A. & Mottaghi, R. [Visual Semantic Navigation using Scene Priors](<https://arxiv.org/abs/1810.06543>). *ICLR* (2019).
87. Mark, S., Moran, R., Parr, T., Kennerley, S. W. & Behrens, T. E. J. [Transferring structural knowledge across cognitive maps in humans and models](<https://doi.org/10.1038/s41467-020-18254-6>). *Nature Communications 11, 4783* (2020).
88. Tang, H., Yan, R. & Tan, K. C. [Cognitive Navigation by Neuro-Inspired Localization, Mapping, and Episodic Memory](<https://doi.org/10.1109/TCDS.2017.2776965>). *IEEE Transactions on Cognitive and Developmental Systems 10, 751–761* (2018).
89. Madl, T., Chen, K., Montaldi, D. & Trappl, R. [Computational cognitive models of spatial memory in navigation space: A review](<https://doi.org/10.1016/j.neunet.2015.01.002>). *Neural Networks 65, 18–43* (2015).
90. Lee, J. et al. [Learning robust autonomous navigation and locomotion for wheeled-legged robots](<https://doi.org/10.1126/scirobotics.adi9641>). *Science Robotics 9, eadi9641* (2024).
91. Stürzl, W. & Mallot, H. A. [Efficient visual homing based on Fourier transformed panoramic images](<https://doi.org/10.1016/j.robot.2005.12.001>). *Robotics and Autonomous Systems 54, 300–313* (2006).
92. Zhu, X. [Temporally extended successor feature neural episodic control](<https://doi.org/10.1038/s41598-024-65687-w>). *Scientific Reports 14, 15103* (2024).
93. Sarch, G., Wu, Y., Tarr, M. & Fragkiadaki, K. [Open-Ended Instructable Embodied Agents with Memory-Augmented Large Language Models](<https://doi.org/10.18653/v1/2023.findings-emnlp.226>). *Findings of EMNLP, 3468–3500* (2023).
94. Chang, M. et al. [GOAT: GO to Any Thing](<https://doi.org/10.48550/arxiv.2311.06430>). *arXiv:2311.06430* (2023).
95. Radford, A. et al. [Learning Transferable Visual Models From Natural Language Supervision](<https://proceedings.mlr.press/v139/radford21a.html>). *ICML, 8748–8763* (2021).
96. Chen, B. et al. [SpatialVLM: Endowing Vision-Language Models with Spatial Reasoning Capabilities](<https://doi.org/10.1109/CVPR52733.2024.01370>). *CVPR, 14455–14465* (2024).
97. Liu, D. et al. [Robotic Navigation Based on Experiences and Predictive Map Inspired by Spatial Cognition](<https://doi.org/10.1109/TMECH.2022.3155614>). *IEEE/ASME Transactions on Mechatronics 27, 4316–4326* (2022).
98. An, D. et al. [ETPNav: Evolving Topological Planning for Vision-Language Navigation in Continuous Environments](<https://doi.org/10.1109/TPAMI.2024.3386695>). *IEEE Transactions on Pattern Analysis and Machine Intelligence 47, 5130–5145* (2025).
99. Bar, A., Zhou, G., Tran, D., Darrell, T. & LeCun, Y. [Navigation World Models](<https://doi.org/10.1109/CVPR52734.2025.01472>). *CVPR, 15791–15801* (2025).
100. Friston, K. et al. [Active inference and learning](<https://doi.org/10.1016/j.neubiorev.2016.06.022>). *Neuroscience &amp; Biobehavioral Reviews 68, 862–879* (2016).
101. Çatal, O., Verbelen, T., Van de Maele, T., Dhoedt, B. & Safron, A. [Robot navigation as hierarchical active inference](<https://doi.org/10.1016/j.neunet.2021.05.010>). *Neural Networks 142, 192–204* (2021).
102. Kahneman, D. [Thinking, Fast and Slow](<https://us.macmillan.com/books/9780374275631/thinkingfastandslow/>). *Farrar, Straus and Giroux* (2011).
103. Wu, Y., Zhang, P., Gu, M., Zheng, J. & Bai, X. [Embodied navigation with multi-modal information: A survey from tasks to methodology](<https://doi.org/10.1016/j.inffus.2024.102532>). *Information Fusion 112, 102532* (2024).
104. Sridhar, A., Shah, D., Glossop, C. & Levine, S. [NoMaD: Goal Masked Diffusion Policies for Navigation and Exploration](<https://doi.org/10.1109/ICRA57147.2024.10610665>). *ICRA, 63–70* (2024).
105. Li, G. et al. [Edge Accelerated Robot Navigation With Collaborative Motion Planning](<https://doi.org/10.1109/TMECH.2024.3419436>). *IEEE/ASME Transactions on Mechatronics 30, 1166–1178* (2025).
106. Bartolozzi, C., Indiveri, G. & Donati, E. [Embodied neuromorphic intelligence](<https://doi.org/10.1038/s41467-022-28487-2>). *Nature Communications 13, 1024* (2022).
107. Hines, A. D., Milford, M. & Fischer, T. [A compact neuromorphic system for ultra–energy-efficient, on-device robot localization](<https://doi.org/10.1126/scirobotics.ads3968>). *Science Robotics 10, eads3968* (2025).
108. Falanga, D., Kleber, K. & Scaramuzza, D. [Dynamic obstacle avoidance for quadrotors with event cameras](<https://doi.org/10.1126/scirobotics.aaz9712>). *Science Robotics 5, eaaz9712* (2020).
109. Jiang, C. et al. [Neuromorphic antennal sensory system](<https://doi.org/10.1038/s41467-024-46393-7>). *Nature Communications 15, 2109* (2024).
110. Grollier, J. et al. [Neuromorphic spintronics](<https://doi.org/10.1038/s41928-019-0360-9>). *Nature Electronics 3, 360–370* (2020).
111. Romera, M. et al. [Binding events through the mutual synchronization of spintronic nano-neurons](<https://doi.org/10.1038/s41467-022-28159-1>). *Nature Communications 13, 883* (2022).
112. Roy, K. et al. [Spintronic neural systems](<https://doi.org/10.1038/s44287-024-00107-9>). *Nature Reviews Electrical Engineering 1, 714–729* (2024).
113. Sarlin, P.-E. et al. [LaMAR: Benchmarking Localization and Mapping for Augmented Reality](<https://doi.org/10.1007/978-3-031-20071-7_40>). *ECCV, 686–704* (2022).
114. Teng, Z. et al. [360BEV: Panoramic Semantic Mapping for Indoor Bird’s-Eye View](<https://doi.org/10.1109/WACV57701.2024.00044>). *WACV, 372–381* (2024).
115. Majumdar, A. et al. [OpenEQA: Embodied Question Answering in the Era of Foundation Models](<https://doi.org/10.1109/CVPR52733.2024.01560>). *CVPR, 16488–16498* (2024).
116. Yadav, K. et al. [Habitat Challenge 2022](<https://aihabitat.org/challenge/2022/>). *AI Habitat* (2022).
117. Heuer, L., Palmieri, L., Mannucci, A., Koenig, S. & Magnusson, M. [Benchmarking Multi-Robot Coordination in Realistic, Unstructured Human-Shared Environments](<https://doi.org/10.1109/ICRA57147.2024.10611005>). *ICRA, 14541–14547* (2024).
118. Marcus, H. J. et al. [The IDEAL framework for surgical robotics: development, comparative evaluation and long-term monitoring](<https://doi.org/10.1038/s41591-023-02732-7>). *Nature Medicine 30, 61–75* (2024).
119. Bono, G. et al. [Learning to Navigate Efficiently and Precisely in Real Environments](<https://doi.org/10.1109/CVPR52733.2024.01689>). *CVPR, 17837–17846* (2024).
120. Zhang, R., Pitkow, X. & Angelaki, D. E. [Inductive biases of neural network modularity in spatial navigation](<https://doi.org/10.1126/sciadv.adk1256>). *Science Advances 10, eadk1256* (2024).
121. Whittington, J. C. R. et al. [The Tolman-Eichenbaum Machine: Unifying Space and Relational Memory through Generalization in the Hippocampal Formation](<https://doi.org/10.1016/j.cell.2020.10.024>). *Cell 183, 1249–1263.e23* (2020).
122. Zhou, C. et al. [Human-behaviour-based social locomotion model improves the humanization of social robots](<https://doi.org/10.1038/s42256-022-00542-z>). *Nature Machine Intelligence 4, 1040–1052* (2022).
123. Hao, Z. et al. [Needs-guided Robotic Decision-Making based on Independent Reinforcement Learning](<https://escholarship.org/uc/item/8r05h6pc>). *Proceedings of the Cognitive Science Society 46, 46–53* (2024).
124. von Frisch, K. [The Dance Language and Orientation of Bees](<https://doi.org/10.4159/harvard.9780674418776>). *Harvard University Press* (1993).
125. Reinhard, J., Srinivasan, M. V. & Zhang, S. [Scent-triggered navigation in honeybees](<https://doi.org/10.1038/427411a>). *Nature 427, 411–411* (2004).
126. George, D. et al. [Clone-structured graph representations enable flexible learning and vicarious evaluation of cognitive maps](<https://doi.org/10.1038/s41467-021-22559-5>). *Nature Communications 12, 2392* (2021).
127. Assran, M. et al. [Self-Supervised Learning from Images with a Joint-Embedding Predictive Architecture](<https://doi.org/10.1109/CVPR52729.2023.01499>). *CVPR, 15619–15629* (2023).
128. Behzadian, B., Agarwal, P., Burgard, W. & Tipaldi, G. D. [Monte Carlo localization in hand-drawn maps](<https://doi.org/10.1109/IROS.2015.7353985>). *IROS, 4291–4296* (2015).
129. Boniardi, F., Behzadian, B., Burgard, W. & Tipaldi, G. D. [Robot navigation in hand-drawn sketched maps](<https://doi.org/10.1109/ECMR.2015.7324188>). *ECMR, 1–6* (2015).
130. Xu, C., Amato, C. & Wong, L. L. S. [Robot Navigation in Unseen Environments using Coarse Maps](<https://doi.org/10.1109/ICRA57147.2024.10611256>). *ICRA, 2932–2938* (2024).
131. Ramsauer, H. et al. [Hopfield Networks is All You Need](<https://openreview.net/forum?id=tL89RnzIiCd>). *ICLR* (2021).
132. Anokhin, P., Sorokin, A., Burtsev, M. & Friston, K. [Associative Learning and Active Inference](<https://doi.org/10.1162/neco_a_01711>). *Neural Computation 36, 2602–2635* (2024).
133. Wang, Z. et al. [Scaling Data Generation in Vision-and-Language Navigation](<https://doi.org/10.1109/ICCV51070.2023.01103>). *ICCV, 11975–11986* (2023).
134. Gervet, T., Chintala, S., Batra, D., Malik, J. & Chaplot, D. S. [Navigating to objects in the real world](<https://doi.org/10.1126/scirobotics.adf6991>). *Science Robotics 8, eadf6991* (2023).
135. Schulze Buschoff, L. M., Akata, E., Bethge, M. & Schulz, E. [Visual cognition in multimodal large language models](<https://doi.org/10.1038/s42256-024-00963-y>). *Nature Machine Intelligence 7, 96–106* (2025).
136. Momennejad, I. et al. [Evaluating Cognitive Maps and Planning in Large Language Models with CogEval](<https://doi.org/10.52202/075280-3056>). *Advances in Neural Information Processing Systems 36, 69736–69751* (2023).
137. Subramonyam, H., Pea, R., Pondoc, C., Agrawala, M. & Seifert, C. [Bridging the Gulf of Envisioning: Cognitive Challenges in Prompt Based Interactions with LLMs](<https://doi.org/10.1145/3613904.3642754>). *CHI, 1–19* (2024).

[Back to references ↑](#references)

</details>
