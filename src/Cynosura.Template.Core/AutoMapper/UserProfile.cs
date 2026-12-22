using System.Linq;
using AutoMapper;
using Microsoft.AspNetCore.Identity;
using Cynosura.Template.Core.Entities;
using Cynosura.Template.Core.Requests.Users;
using Cynosura.Template.Core.Requests.Users.Models;

namespace Cynosura.Template.Core.AutoMapper
{
    public class UserProfile : Profile
    {
        public UserProfile()
        {
            CreateMap<User, UserModel>()
                .ForMember(dst => dst.Logins, opt => opt.Ignore())
                .ForMember(dst => dst.RoleIds, opt => opt.MapFrom(src => src.Roles.Select(e => e.Id)));
            CreateMap<UserLoginInfo, LoginShortModel>();
            CreateMap<User, UserShortModel>();
            CreateMap<CreateUser, User>();
            CreateMap<UpdateUser, User>();
        }
    }
}
