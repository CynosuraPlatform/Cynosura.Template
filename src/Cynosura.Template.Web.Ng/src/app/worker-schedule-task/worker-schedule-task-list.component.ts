import { Component, OnInit, Input } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { MatDialog } from '@angular/material/dialog';
import { forkJoin, of } from 'rxjs';
import { catchError, mergeMap } from 'rxjs/operators';

import { ModalHelper } from '../core/modal.helper';
import { StoreService } from '../core/store.service';
import { Error } from '../core/error.model';
import { Page, PageSettings } from '../core/page.model';
import { NoticeHelper } from '../core/notice.helper';

import { WorkerScheduleTask, WorkerScheduleTaskListState } from '../worker-schedule-task-core/worker-schedule-task.model';
import { WorkerScheduleTaskService } from '../worker-schedule-task-core/worker-schedule-task.service';
import { WorkerScheduleTaskEditComponent } from './worker-schedule-task-edit.component';
import { Sort } from '@angular/material/sort';
import { OrderDirectionManager } from '../core/models/order-direction.model';

import { TranslocoService } from '@jsverse/transloco';
import { ColumnDescription } from '../core/column-settings.component';
import { StoredValueService } from '../core/stored-value.service';

@Component({
    selector: 'app-worker-schedule-task-list',
    templateUrl: './worker-schedule-task-list.component.html',
    styleUrls: ['./worker-schedule-task-list.component.scss'],
    standalone: false
})
export class WorkerScheduleTaskListComponent implements OnInit {
  content: Page<WorkerScheduleTask>;
  pageSizeOptions = PageSettings.pageSizeOptions;
  defaultColumns = [
    'select',
    'seconds',
    'minutes',
    'hours',
    'dayOfMonth',
    'month',
    'dayOfWeek',
    'year',
    'action'
  ];
  columnDescriptions: ColumnDescription[] = [
    { name: 'select', isSystem: true },
    { name: 'id', displayName: this.translocoService.translate('Id') },
    { name: 'creationDate', displayName: this.translocoService.translate('Creation Date') },
    { name: 'modificationDate', displayName: this.translocoService.translate('Modification Date') },
    { name: 'creationUser', displayName: this.translocoService.translate('Creation User') },
    { name: 'modificationUser', displayName: this.translocoService.translate('Modification User') },
    { name: 'workerInfo', displayName: this.translocoService.translate('Worker') },
    { name: 'seconds', displayName: this.translocoService.translate('Seconds') },
    { name: 'minutes', displayName: this.translocoService.translate('Minutes') },
    { name: 'hours', displayName: this.translocoService.translate('Hours') },
    { name: 'dayOfMonth', displayName: this.translocoService.translate('Day of Month') },
    { name: 'month', displayName: this.translocoService.translate('Month') },
    { name: 'dayOfWeek', displayName: this.translocoService.translate('Day of Week') },
    { name: 'year', displayName: this.translocoService.translate('Year') },
    { name: 'action', isSystem: true },
  ];
  columns = this.storedValueService.getStoredValue('workerScheduleTaskColumns', this.defaultColumns,
    ColumnDescription.filter(this.columnDescriptions));
  selectedIds = new Set<number>();

  @Input()
  state: WorkerScheduleTaskListState;

  @Input()
  baseRoute = '/worker-schedule-task';

  constructor(
    private translocoService: TranslocoService,
    private storedValueService: StoredValueService,
    private dialog: MatDialog,
    private modalHelper: ModalHelper,
    private workerScheduleTaskService: WorkerScheduleTaskService,
    private noticeHelper: NoticeHelper
    ) {
  }

  ngOnInit() {
    this.getWorkerScheduleTasks();
  }

  private getWorkerScheduleTasks() {
    this.selectedIds = new Set<number>();
    this.workerScheduleTaskService.getWorkerScheduleTasks({
      pageIndex: this.state.pageIndex,
      pageSize: this.state.pageSize,
      filter: this.state.filter,
      orderBy: this.state.orderBy,
      orderDirection: this.state.orderDirection
    }).subscribe(content => this.content = content);
  }

  onSearch() {
    this.state.pageIndex = 0;
    this.getWorkerScheduleTasks();
  }

  onReset() {
    this.state.pageIndex = 0;
    this.state.filter.text = null;
    this.getWorkerScheduleTasks();
  }

  onCreate() {
    WorkerScheduleTaskEditComponent.show(this.dialog, null, this.state.filter.workerInfoId).subscribe(() => {
      this.getWorkerScheduleTasks();
    });
  }

  onExport(): void {
    this.workerScheduleTaskService.exportWorkerScheduleTasks({ filter: this.state.filter })
      .subscribe(file => {
        file.download();
      });
  }

  onEdit(id: number) {
    WorkerScheduleTaskEditComponent.show(this.dialog, id).subscribe(() => {
      this.getWorkerScheduleTasks();
    });
  }

  onDelete(id: number) {
    this.modalHelper.confirmDelete()
      .pipe(
        mergeMap(() => this.workerScheduleTaskService.deleteWorkerScheduleTask({ id }))
      )
      .subscribe(() => this.getWorkerScheduleTasks(),
        error => this.onError(error));
  }

  onDeleteSelected() {
    this.modalHelper.confirmDelete()
      .pipe(
        mergeMap(() => forkJoin([...this.selectedIds]
          .map(id => this.workerScheduleTaskService.deleteWorkerScheduleTask({ id })
            .pipe(
              catchError(error => { this.onError(error); return of({}); })
            ))))
      )
      .subscribe(() => this.getWorkerScheduleTasks());
  }

  onPage(page: PageEvent) {
    this.state.pageIndex = page.pageIndex;
    this.state.pageSize = page.pageSize;
    this.getWorkerScheduleTasks();
  }

  onSortChange(sortState: Sort) {
    this.state.orderDirection = OrderDirectionManager.getOrderDirectionBySort(sortState);
    this.state.orderBy = OrderDirectionManager.getOrderByBySort(sortState);
    this.getWorkerScheduleTasks();
  }

  onError(error: Error) {
    if (error) {
      this.noticeHelper.showError(error);
    }
  }
}
