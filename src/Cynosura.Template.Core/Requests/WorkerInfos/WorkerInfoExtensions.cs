using System;
using System.Linq;
using Cynosura.Template.Core.Entities;
using Cynosura.Template.Core.Infrastructure;
using Cynosura.Template.Core.Requests.WorkerInfos.Models;

namespace Cynosura.Template.Core.Requests.WorkerInfos
{
    public static class WorkerInfoExtensions
    {
        public static IOrderedQueryable<WorkerInfo> OrderBy(this IQueryable<WorkerInfo> queryable, string? propertyName, OrderDirection? direction)
        {
            switch (propertyName)
            {                
                case "Id":
                    return direction == OrderDirection.Descending
                        ? queryable.OrderByDescending(e => e.Id)
                        : queryable.OrderBy(e => e.Id);
                case "CreationDate":
                    return direction == OrderDirection.Descending
                        ? queryable.OrderByDescending(e => e.CreationDate)
                        : queryable.OrderBy(e => e.CreationDate);
                case "ModificationDate":
                    return direction == OrderDirection.Descending
                        ? queryable.OrderByDescending(e => e.ModificationDate)
                        : queryable.OrderBy(e => e.ModificationDate);
                case "CreationUser":
                    return direction == OrderDirection.Descending
                        ? queryable.OrderByDescending(e => e.CreationUser!.UserName)
                        : queryable.OrderBy(e => e.CreationUser!.UserName);
                case "ModificationUser":
                    return direction == OrderDirection.Descending
                        ? queryable.OrderByDescending(e => e.ModificationUser!.UserName)
                        : queryable.OrderBy(e => e.ModificationUser!.UserName);
                case "Name":
                    return direction == OrderDirection.Descending
                        ? queryable.OrderByDescending(e => e.Name)
                        : queryable.OrderBy(e => e.Name);
                case "ClassName":
                    return direction == OrderDirection.Descending
                        ? queryable.OrderByDescending(e => e.ClassName)
                        : queryable.OrderBy(e => e.ClassName);
                case "RetryCount":
                    return direction == OrderDirection.Descending
                        ? queryable.OrderByDescending(e => e.RetryCount)
                        : queryable.OrderBy(e => e.RetryCount);
                case "RetryInterval":
                    return direction == OrderDirection.Descending
                        ? queryable.OrderByDescending(e => e.RetryInterval)
                        : queryable.OrderBy(e => e.RetryInterval);
                case "":
                case null:
                    return queryable.OrderBy(e => e.Name);
                default:
                    throw new ArgumentException("Property not found", nameof(propertyName));
            }
        }

        public static IQueryable<WorkerInfo> Filter(this IQueryable<WorkerInfo> queryable, WorkerInfoFilter? filter)
        {
            if (!string.IsNullOrEmpty(filter?.Text))
            {
                queryable = queryable.Where(e => e.Name.ContainsTrim(filter.Text) || e.ClassName.ContainsTrim(filter.Text));
            }
            if (!string.IsNullOrEmpty(filter?.Name))
            {
                queryable = queryable.Where(e => e.Name.ContainsTrim(filter.Name));
            }
            if (!string.IsNullOrEmpty(filter?.ClassName))
            {
                queryable = queryable.Where(e => e.ClassName.ContainsTrim(filter.ClassName));
            }
            if (filter?.RetryCountFrom != null)
            {
                queryable = queryable.Where(e => e.RetryCount >= filter.RetryCountFrom);
            }
            if (filter?.RetryCountTo != null)
            {
                queryable = queryable.Where(e => e.RetryCount <= filter.RetryCountTo);
            }
            if (filter?.RetryIntervalFrom != null)
            {
                queryable = queryable.Where(e => e.RetryInterval >= filter.RetryIntervalFrom);
            }
            if (filter?.RetryIntervalTo != null)
            {
                queryable = queryable.Where(e => e.RetryInterval <= filter.RetryIntervalTo);
            }
            return queryable;
        }
    }
}
