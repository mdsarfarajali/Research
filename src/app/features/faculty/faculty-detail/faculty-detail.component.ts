import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FacultyService } from '../../../core/services/faculty.service';
import { FacultyProfile } from '../../../core/models';

@Component({
  standalone: false,
  selector: 'app-faculty-detail',
  templateUrl: './faculty-detail.component.html',
  styleUrls: ['./faculty-detail.component.scss']
})
export class FacultyDetailComponent implements OnInit {
  profile: FacultyProfile | null = null;
  isLoading = true;

  constructor(private route: ActivatedRoute, private router: Router, private facultyService: FacultyService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) { this.facultyService.getById(id).subscribe(p => { this.profile = p || null; this.isLoading = false; this.cdr.detectChanges(); }); }
  }

  goBack(): void { this.router.navigate(['/faculty']); }
}
