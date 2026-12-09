using CodeConnect.Api.Posts;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddOpenApi();
builder.Services.AddSingleton<PostStore>();
builder.Services.AddCors(options =>
{
    options.AddPolicy("WebClient", policy =>
    {
        policy.WithOrigins("http://localhost:5173", "http://127.0.0.1:5173")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseCors("WebClient");

var api = app.MapGroup("/api");

api.MapGet("/health", () => Results.Ok(new
{
    status = "healthy",
    service = "CodeConnect.Api",
    environment = app.Environment.EnvironmentName,
    timestamp = DateTimeOffset.UtcNow
}))
.WithName("GetHealth");

api.MapGet("/posts", (PostStore store) => Results.Ok(store.GetAll()))
    .WithName("GetPosts");

api.MapPost("/posts", (CreatePostRequest request, PostStore store) =>
{
    var (success, post, error) = store.Create(request);
    return success && post is not null
        ? Results.Created($"/api/posts/{post.Id}", post)
        : Results.BadRequest(new { error });
})
.WithName("CreatePost");

api.MapPost("/posts/{id:guid}/like", (Guid id, PostStore store) =>
{
    var updated = store.ToggleLike(id);
    return updated is not null
        ? Results.Ok(updated)
        : Results.NotFound(new { error = "Post not found." });
})
.WithName("LikePost");

app.Run();
