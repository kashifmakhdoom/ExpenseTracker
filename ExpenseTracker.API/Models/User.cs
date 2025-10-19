using ExpenseTracker.API.Models.Base;
using System.Transactions;

namespace ExpenseTracker.API.Models
{
    public class User : BaseEntity
    {
        public string Email { get; set; }
        public string Password { get; set; }

        public List<Transaction> Transactions { get; set; }
    }
}
