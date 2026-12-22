using System;
using System.Linq;
using Cynosura.Template.Core.Entities;
using Cynosura.Template.Core.Infrastructure;
using Cynosura.Template.Core.Requests.Roles.Models;

namespace Cynosura.Template.Core.Requests.Roles
{
    public static class RoleExtensions
    {
        public static IOrderedQueryable<Role> OrderBy(this IQueryable<Role> queryable, string? propertyName, OrderDirection? direction)
        {
            switch (propertyName)
            {                
                case "CreationDate":
                    return direction == OrderDirection.Descending
                        ? queryable.OrderByDescending(e => e.CreationDate)
                        : queryable.OrderBy(e => e.CreationDate);
                case "ModificationDate":
                    return direction == OrderDirection.Descending
                        ? queryable.OrderByDescending(e => e.ModificationDate)
                        : queryable.OrderBy(e => e.ModificationDate);
                case "Name":
                    return direction == OrderDirection.Descending
                        ? queryable.OrderByDescending(e => e.Name)
                        : queryable.OrderBy(e => e.Name);
                case "DisplayName":
                    return direction == OrderDirection.Descending
                        ? queryable.OrderByDescending(e => e.DisplayName)
                        : queryable.OrderBy(e => e.DisplayName);
                case "":
                case null:
                    return queryable.OrderBy(e => e.Id);
                default:
                    throw new ArgumentException("Property not found", nameof(propertyName));
            }
        }

        public static IQueryable<Role> Filter(this IQueryable<Role> queryable, RoleFilter? filter)
        {
            if (!string.IsNullOrEmpty(filter?.Text))
            {
                queryable = queryable.Where(e => e.Name!.ContainsTrim(filter.Text) || e.DisplayName.ContainsTrim(filter.Text));
            }
            if (!string.IsNullOrEmpty(filter?.Name))
            {
                queryable = queryable.Where(e => e.Name!.ContainsTrim(filter.Name));
            }
            if (!string.IsNullOrEmpty(filter?.DisplayName))
            {
                queryable = queryable.Where(e => e.DisplayName.ContainsTrim(filter.DisplayName));
            }
            return queryable;
        }
    }
}
