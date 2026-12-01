import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Proficiency } from '../proficiency';

@Component({
  selector: 'app-directives',
  imports: [FormsModule],
  templateUrl: './directives.html',
  styleUrl: './directives.css'
})
export class Directives {
  // @if
  showProjects = true;

  // @for
  projects = [
    { name: 'Nook Finder', tech: 'Quiet places finder around Angeles City' },
    { name: 'SoyHaven', tech: 'Restaurant finder around Angeles City' },
    { name: 'IMJ Core', tech: 'Technology and news website' }
  ];

  // @switch
  selectedLevel = 'All';
  proficiencies: Proficiency[] = [
    { category: 'Languages', tool: 'HTML and CSS', level: 'Intermediate' },
    { category: 'Languages', tool: 'JavaScript', level: 'Intermediate' },
    { category: 'Languages', tool: 'TypeScript', level: 'Beginner' },
    { category: 'Frameworks', tool: 'Angular', level: 'Beginner' },
    { category: 'Tools', tool: 'Visual Studio Code', level: 'Advanced' },
    { category: 'Tools', tool: 'Git and GitHub', level: 'Intermediate' },
    { category: 'Tools', tool: 'Node.js and npm', level: 'Intermediate' },
    { category: 'Tools', tool: 'Angular CLI', level: 'Beginner' },
    { category: 'Practices', tool: 'Responsive design', level: 'Intermediate' },
    { category: 'Practices', tool: 'Accessibility', level: 'Beginner' }
  ];

  toggleProjects() {
    this.showProjects = !this.showProjects;
  }

  filteredProficiencies() {
    if (this.selectedLevel === 'All') {
      return this.proficiencies;
    }
    return this.proficiencies.filter(item => item.level === this.selectedLevel);
  }
}
