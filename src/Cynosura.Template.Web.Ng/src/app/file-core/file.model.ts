import { OrderDirection } from '../core/models/order-direction.model';
import { PageSettings } from '../core/page.model';
import { FileFilter } from './file-filter.model';
import { FileGroup } from '../file-group-core/file-group.model';
import { User } from '../user-core/user.model';

export class File {
  id: number;
  creationDate: Date;
  modificationDate: Date;
  creationUserId: number;
  creationUser: User;
  modificationUserId: number;
  modificationUser: User;
  name: string;
  contentType: string;
  url: string;
  groupId: number;
  group: FileGroup;
}

export class FileListState {
  pageSize = PageSettings.pageSize;
  pageIndex = 0;
  filter = new FileFilter();
  orderBy?: string;
  orderDirection?: OrderDirection;
}
