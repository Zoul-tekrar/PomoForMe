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

builder.Services.AddCors(options =>
{
    options.AddPolicy("DevCors", policy =>
        policy.WithOrigins(
                "https://localhost:3000",
                "http://localhost:3000",  // CRA/Next dev
                "http://localhost:5173",
                "https://localhost:5173"// Vite dev
            )
            .AllowAnyHeader()
            .AllowAnyMethod()
    );
});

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
app.UseCors("DevCors");

app.UseRouting();
app.MapControllers();

app.UseAuthorization();


app.Run();
