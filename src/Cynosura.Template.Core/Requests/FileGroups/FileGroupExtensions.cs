using System;
using System.Linq;
using Cynosura.Template.Core.Entities;
using Cynosura.Template.Core.Infrastructure;
using Cynosura.Template.Core.Requests.FileGroups.Models;

namespace Cynosura.Template.Core.Requests.FileGroups
{
    public static class FileGroupExtensions
    {
        public static IOrderedQueryable<FileGroup> OrderBy(this IQueryable<FileGroup> queryable, string? propertyName, OrderDirection? direction)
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
                case "Type":
                    return direction == OrderDirection.Descending
                        ? queryable.OrderByDescending(e => e.Type)
                        : queryable.OrderBy(e => e.Type);
                case "Location":
                    return direction == OrderDirection.Descending
                        ? queryable.OrderByDescending(e => e.Location)
                        : queryable.OrderBy(e => e.Location);
                case "Accept":
                    return direction == OrderDirection.Descending
                        ? queryable.OrderByDescending(e => e.Accept)
                        : queryable.OrderBy(e => e.Accept);
                case "":
                case null:
                    return queryable.OrderBy(e => e.Id);
                default:
                    throw new ArgumentException("Property not found", nameof(propertyName));
            }
        }

        public static IQueryable<FileGroup> Filter(this IQueryable<FileGroup> queryable, FileGroupFilter? filter)
        {
            if (!string.IsNullOrEmpty(filter?.Text))
            {
                queryable = queryable.Where(e => e.Name.ContainsTrim(filter.Text) || e.Location!.ContainsTrim(filter.Text) || e.Accept!.ContainsTrim(filter.Text));
            }
            if (!string.IsNullOrEmpty(filter?.Name))
            {
                queryable = queryable.Where(e => e.Name.ContainsTrim(filter.Name));
            }
            if (filter?.Type != null)
            {
                queryable = queryable.Where(e => e.Type == filter.Type);
            }
            if (!string.IsNullOrEmpty(filter?.Location))
            {
                queryable = queryable.Where(e => e.Location!.ContainsTrim(filter.Location));
            }
            if (!string.IsNullOrEmpty(filter?.Accept))
            {
                queryable = queryable.Where(e => e.Accept!.ContainsTrim(filter.Accept));
            }
            return queryable;
        }
    }
}
