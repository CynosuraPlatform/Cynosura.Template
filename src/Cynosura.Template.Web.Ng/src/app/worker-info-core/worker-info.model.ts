import { OrderDirection } from '../core/models/order-direction.model';
import { PageSettings } from '../core/page.model';
import { WorkerInfoFilter } from './worker-info-filter.model';
import { User } from '../user-core/user.model';

export class WorkerInfo {
  id: number;
  creationDate: Date;
  modificationDate: Date;
  creationUserId: number;
  creationUser: User;
  modificationUserId: number;
  modificationUser: User;
  name: string;
  className: string;
  retryCount: number;
  retryInterval: string;
}

export class WorkerInfoListState {
  pageSize = PageSettings.pageSize;
  pageIndex = 0;
  filter = new WorkerInfoFilter();
  orderBy?: string;
  orderDirection?: OrderDirection;
}
