using System;
using System.Linq;
using Cynosura.Template.Core.Entities;
using Cynosura.Template.Core.Infrastructure;
using Cynosura.Template.Core.Requests.WorkerRuns.Models;

namespace Cynosura.Template.Core.Requests.WorkerRuns
{
    public static class WorkerRunExtensions
    {
        public static IOrderedQueryable<WorkerRun> OrderBy(this IQueryable<WorkerRun> queryable, string? propertyName, OrderDirection? direction)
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
                case "WorkerInfo":
                    return direction == OrderDirection.Descending
                        ? queryable.OrderByDescending(e => e.WorkerInfo.Name)
                        : queryable.OrderBy(e => e.WorkerInfo.Name);
                case "Status":
                    return direction == OrderDirection.Descending
                        ? queryable.OrderByDescending(e => e.Status)
                        : queryable.OrderBy(e => e.Status);
                case "StartDateTime":
                    return direction == OrderDirection.Descending
                        ? queryable.OrderByDescending(e => e.StartDateTime)
                        : queryable.OrderBy(e => e.StartDateTime);
                case "EndDateTime":
                    return direction == OrderDirection.Descending
                        ? queryable.OrderByDescending(e => e.EndDateTime)
                        : queryable.OrderBy(e => e.EndDateTime);
                case "Data":
                    return direction == OrderDirection.Descending
                        ? queryable.OrderByDescending(e => e.Data)
                        : queryable.OrderBy(e => e.Data);
                case "Result":
                    return direction == OrderDirection.Descending
                        ? queryable.OrderByDescending(e => e.Result)
                        : queryable.OrderBy(e => e.Result);
                case "ResultData":
                    return direction == OrderDirection.Descending
                        ? queryable.OrderByDescending(e => e.ResultData)
                        : queryable.OrderBy(e => e.ResultData);
                case "TriesLeft":
                    return direction == OrderDirection.Descending
                        ? queryable.OrderByDescending(e => e.TriesLeft)
                        : queryable.OrderBy(e => e.TriesLeft);
                case "NeedRetry":
                    return direction == OrderDirection.Descending
                        ? queryable.OrderByDescending(e => e.NeedRetry)
                        : queryable.OrderBy(e => e.NeedRetry);
                case "":
                case null:
                    return queryable.OrderByDescending(e => e.Id);
                default:
                    throw new ArgumentException("Property not found", nameof(propertyName));
            }
        }

        public static IQueryable<WorkerRun> Filter(this IQueryable<WorkerRun> queryable, WorkerRunFilter? filter)
        {
            if (!string.IsNullOrEmpty(filter?.Text))
            {
                queryable = queryable.Where(e => e.Data!.ContainsTrim(filter.Text) || e.Result!.ContainsTrim(filter.Text) || e.ResultData!.ContainsTrim(filter.Text));
            }
            if (filter?.WorkerInfoId != null)
            {
                queryable = queryable.Where(e => e.WorkerInfoId == filter.WorkerInfoId);
            }
            if (filter?.Status != null)
            {
                queryable = queryable.Where(e => e.Status == filter.Status);
            }
            if (filter?.StartDateTimeFrom != null)
            {
                queryable = queryable.Where(e => e.StartDateTime >= filter.StartDateTimeFrom);
            }
            if (filter?.StartDateTimeTo != null)
            {
                queryable = queryable.Where(e => e.StartDateTime <= filter.StartDateTimeTo);
            }
            if (filter?.EndDateTimeFrom != null)
            {
                queryable = queryable.Where(e => e.EndDateTime >= filter.EndDateTimeFrom);
            }
            if (filter?.EndDateTimeTo != null)
            {
                queryable = queryable.Where(e => e.EndDateTime <= filter.EndDateTimeTo);
            }
            if (!string.IsNullOrEmpty(filter?.Data))
            {
                queryable = queryable.Where(e => e.Data!.ContainsTrim(filter.Data));
            }
            if (!string.IsNullOrEmpty(filter?.Result))
            {
                queryable = queryable.Where(e => e.Result!.ContainsTrim(filter.Result));
            }
            if (!string.IsNullOrEmpty(filter?.ResultData))
            {
                queryable = queryable.Where(e => e.ResultData!.ContainsTrim(filter.ResultData));
            }
            if (filter?.TriesLeftFrom != null)
            {
                queryable = queryable.Where(e => e.TriesLeft >= filter.TriesLeftFrom);
            }
            if (filter?.TriesLeftTo != null)
            {
                queryable = queryable.Where(e => e.TriesLeft <= filter.TriesLeftTo);
            }
            if (filter?.NeedRetry != null)
            {
                queryable = queryable.Where(e => e.NeedRetry == filter.NeedRetry);
            }
            return queryable;
        }
    }
}
