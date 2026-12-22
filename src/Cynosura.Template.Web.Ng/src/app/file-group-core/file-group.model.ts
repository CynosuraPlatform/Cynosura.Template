import { OrderDirection } from '../core/models/order-direction.model';
import { PageSettings } from '../core/page.model';
import { FileGroupFilter } from './file-group-filter.model';
import { User } from '../user-core/user.model';
import { FileGroupType } from '../file-group-type/file-group-type.model';

export class FileGroup {
  id: number;
  creationDate: Date;
  modificationDate: Date;
  creationUserId: number;
  creationUser: User;
  modificationUserId: number;
  modificationUser: User;
  name: string;
  type: FileGroupType;
  location: string;
  accept: string;
}

export class FileGroupListState {
  pageSize = PageSettings.pageSize;
  pageIndex = 0;
  filter = new FileGroupFilter();
  orderBy?: string;
  orderDirection?: OrderDirection;
}
