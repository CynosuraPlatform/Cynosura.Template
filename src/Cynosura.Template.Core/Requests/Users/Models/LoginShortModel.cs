namespace Cynosura.Template.Core.Requests.Users.Models
{
    public class LoginShortModel
    {
        public string? ProviderDisplayName { get; set; }

        public override string ToString()
        {
            return ProviderDisplayName ?? string.Empty;
        }
    }
}
