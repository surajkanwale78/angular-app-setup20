import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Child } from './child/child';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { DataService } from './services/data.service';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,Child,ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-app-setup20');
  users: any[] = [];
  searchControl = new FormControl('');
  constructor(private dataService: DataService) {}
  ngOnInit(): void {
    this.searchControl.valueChanges.pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap(search => this.dataService.getData(search || ''))
    ).subscribe((data: any) => {
      this.users = data;
    });
  }
}
