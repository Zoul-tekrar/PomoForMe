using Pomoforme.Application.Interfaces;
using Pomoforme.Application.Sessions.GetSessions;
using Pomoforme.Application.Sessions.StartSession;
using Pomoforme.Database.Repositories;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// DI
builder.Services.AddScoped<GetSessionsHandler>();
builder.Services.AddScoped<StartSessionHandler>();
builder.Services.AddSingleton<ISessionRepository, InMemorySessionRepository>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error");
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}
app.UseSwagger();
app.UseSwaggerUI();

app.UseHttpsRedirection();
app.UseStaticFiles();

app.UseRouting();
app.MapControllers();

app.UseAuthorization();


app.Run();
