using System.Collections.Concurrent;

namespace CodeConnect.Api.Posts;

public sealed record PostItem(
    Guid Id,
    string Title,
    string Summary,
    string Author,
    IReadOnlyList<string> Tags,
    int Likes,
    DateTimeOffset CreatedAt);

public sealed record CreatePostRequest(
    string Title,
    string Summary,
    string Author,
    IReadOnlyList<string>? Tags);

public sealed class PostStore
{
    private readonly ConcurrentDictionary<Guid, PostItem> _posts = new();

    public PostStore()
    {
        SeedInitialPosts();
    }

    public IReadOnlyList<PostItem> GetAll() =>
        _posts.Values
            .OrderByDescending(post => post.CreatedAt)
            .ToArray();

    public (bool Success, PostItem? Post, string? Error) Create(CreatePostRequest request)
    {
        var title = request.Title?.Trim() ?? string.Empty;
        var summary = request.Summary?.Trim() ?? string.Empty;
        var author = request.Author?.Trim() ?? string.Empty;

        if (string.IsNullOrWhiteSpace(title) || string.IsNullOrWhiteSpace(summary) || string.IsNullOrWhiteSpace(author))
        {
            return (false, null, "Title, summary, and author are required.");
        }

        var normalizedTags = (request.Tags ?? [])
            .Select(tag => tag.Trim())
            .Where(tag => !string.IsNullOrWhiteSpace(tag))
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .Take(5)
            .ToArray();

        var post = new PostItem(
            Guid.NewGuid(),
            title,
            summary,
            author,
            normalizedTags,
            0,
            DateTimeOffset.UtcNow);

        _posts[post.Id] = post;
        return (true, post, null);
    }

    public PostItem? ToggleLike(Guid id)
    {
        while (_posts.TryGetValue(id, out var existing))
        {
            var updated = existing with { Likes = existing.Likes + 1 };
            if (_posts.TryUpdate(id, updated, existing))
            {
                return updated;
            }
        }

        return null;
    }

    private void SeedInitialPosts()
    {
        var now = DateTimeOffset.UtcNow;
        var seed = new[]
        {
            new PostItem(
                Guid.Parse("11111111-1111-1111-1111-111111111111"),
                "Monorepo com React + Vite e .NET 10",
                "Estrutura unificada com npm workspaces orquestrando frontend React.js e backend C# ASP.NET Core.",
                "@codeconnect",
                ["React", "Vite", ".NET"],
                12,
                now.AddMinutes(-30)),
            new PostItem(
                Guid.Parse("22222222-2222-2222-2222-222222222222"),
                "Minimal APIs no ASP.NET Core",
                "Endpoints enxutos, tipados e rápidos para servir aplicações SPA com proxy integrado no Vite.",
                "@devbrasil",
                ["C#", "ASP.NET", "API"],
                8,
                now.AddMinutes(-10))
        };

        foreach (var item in seed)
        {
            _posts[item.Id] = item;
        }
    }
}
