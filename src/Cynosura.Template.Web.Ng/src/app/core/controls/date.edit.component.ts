import { Component, Input, OnDestroy, ElementRef, Optional, Self, DoCheck } from '@angular/core';
import { ControlValueAccessor, NgControl } from '@angular/forms';
import { MatFormFieldControl } from '@angular/material/form-field';
import { FocusMonitor } from '@angular/cdk/a11y';
import { coerceBooleanProperty } from '@angular/cdk/coercion';

import { Subject } from 'rxjs';
import { DateEditValue, mapDateValue } from './date-edit-value';

@Component({
    selector: 'app-date-edit',
    templateUrl: './date.edit.component.html',
    providers: [
        { provide: MatFormFieldControl, useExisting: DateEditComponent }
    ],
    standalone: false
})
export class DateEditComponent implements ControlValueAccessor, MatFormFieldControl<DateEditValue>, OnDestroy, DoCheck {

  static nextId = 0;

  stateChanges = new Subject<void>();
  focused = false;
  controlType = 'app-date-edit';
  id = `date-edit-${DateEditComponent.nextId++}`;
  describedBy = '';

  errorState = false;

  get empty() {
    return !this.value;
  }

  get shouldLabelFloat() { return this.focused || !this.empty; }

  @Input()
  selectMode: 'single' | 'range' = 'single';

  @Input()
  get value(): DateEditValue { return this.modelValue; }
  set value(value: DateEditValue) {
    this.modelValue = value;
    // Date-only values store the calendar day in UTC. The picker displays local dates.
    this.pickerValue = mapDateValue(value, date =>
      new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  }
  private modelValue: DateEditValue;
  private pickerValue: DateEditValue;

  @Input()
  name: string;

  @Input()
  placeholder: string;

  @Input()
  type = 'text';

  @Input()
  get required(): boolean { return this.innerRequired; }
  set required(value: boolean) {
    this.innerRequired = coerceBooleanProperty(value);
    this.stateChanges.next();
  }
  private innerRequired = false;

  @Input()
  get disabled(): boolean { return this.innerDisabled; }
  set disabled(value: boolean) {
    this.innerDisabled = coerceBooleanProperty(value);
    this.stateChanges.next();
  }
  private innerDisabled = false;

  get innerValue(): DateEditValue {
    return this.pickerValue;
  }

  set innerValue(val: DateEditValue) {
    this.value = mapDateValue(val, this.removeTimezone);
    this.onChange(this.value);
    this.onTouched();
  }

  onChange: any = () => { };
  onTouched: any = () => { };

  constructor(private fm: FocusMonitor, private elRef: ElementRef<HTMLElement>,
              @Optional() @Self() public ngControl: NgControl) {
    fm.monitor(elRef, true).subscribe(origin => {
      this.focused = !!origin;
      this.stateChanges.next();
    });
    if (this.ngControl !== null) {
      this.ngControl.valueAccessor = this;
    }
  }
  removeTimezone(date: Date): Date {
    return new Date(date.getTime() - date.getTimezoneOffset() * 60 * 1000);
  }

  registerOnChange(fn) {
    this.onChange = fn;
  }

  registerOnTouched(fn) {
    this.onTouched = fn;
  }

  writeValue(value) {
    this.value = mapDateValue(value);
  }

  ngOnDestroy() {
    this.stateChanges.complete();
    this.fm.stopMonitoring(this.elRef);
  }

  setDescribedByIds(ids: string[]) {
    this.describedBy = ids.join(' ');
  }

  onContainerClick(event: MouseEvent) {
  }

  ngDoCheck(): void {
    if (this.ngControl) {
      this.errorState = this.ngControl.invalid;
      this.stateChanges.next();
    }
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }
}
