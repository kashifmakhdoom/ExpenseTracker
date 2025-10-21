namespace ExpenseTracker.API.DTOs
{
    public class UpdateTransactionDto
    {
        public string Type { get; set; }
        public double Amount { get; set; }
        public string Category { get; set; }
        public DateTime UpdatedAt { get; set; }
    }
}
