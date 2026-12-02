export interface SkillGroup {
  title: string
  items: string[]
}

export const skills: SkillGroup[] = [
  { title: 'Jazyky', items: ['Java', 'C#', 'Python', 'TypeScript', 'C / C++', 'Go', 'Rust', 'Kotlin', 'Scala', 'Haskell', 'F#', 'Elixir', 'Ruby', 'Swift', 'Dart', 'Julia', 'R', 'Lua', 'PHP', 'SQL', 'x86-64 assembler'] },
  { title: 'Backend', items: ['Spring Boot', 'ASP.NET Core', 'FastAPI', 'Symfony', 'REST API'] },
  { title: 'Frontend a mobil', items: ['React', 'Blazor', 'Flutter', 'Web Audio', 'HTML / CSS', 'Android', 'Windows Forms'] },
  { title: 'Data a AI', items: ['PostgreSQL', 'MySQL', 'NumPy', 'scikit-learn', 'ggplot2 / Quarto', 'MATLAB'] },
  { title: 'Nástroje', items: ['Git', 'GitHub Actions', 'Docker', 'JUnit', 'xUnit', 'pytest'] },
]
