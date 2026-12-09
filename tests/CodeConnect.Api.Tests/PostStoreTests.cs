using CodeConnect.Api.Posts;

namespace CodeConnect.Api.Tests;

public class PostStoreTests
{
    [Fact]
    public void GetAll_ReturnsSeededPostsOrderedByNewestFirst()
    {
        var store = new PostStore();

        var posts = store.GetAll();

        Assert.Equal(2, posts.Count);
        Assert.True(posts[0].CreatedAt >= posts[1].CreatedAt);
    }

    [Fact]
    public void Create_WithValidInput_AddsPostAndNormalizesTags()
    {
        var store = new PostStore();

        var (success, post, error) = store.Create(new CreatePostRequest(
            "  Novo Post  ",
            "  Resumo do post  ",
            "  @maria  ",
            ["React", "react", "  Vite ", ""]));

        Assert.True(success);
        Assert.Null(error);
        Assert.NotNull(post);
        Assert.Equal("Novo Post", post.Title);
        Assert.Equal("Resumo do post", post.Summary);
        Assert.Equal("@maria", post.Author);
        Assert.Equal(["React", "Vite"], post.Tags);
    }

    [Fact]
    public void Create_WithMissingFields_ReturnsFailure()
    {
        var store = new PostStore();

        var (success, post, error) = store.Create(new CreatePostRequest("", "Resumo", "@maria", null));

        Assert.False(success);
        Assert.Null(post);
        Assert.NotNull(error);
    }

    [Fact]
    public void ToggleLike_IncrementsCountWhenPostExists()
    {
        var store = new PostStore();
        var target = store.GetAll().First();

        var updated = store.ToggleLike(target.Id);

        Assert.NotNull(updated);
        Assert.Equal(target.Likes + 1, updated.Likes);
    }

    [Fact]
    public void ToggleLike_ReturnsNullWhenPostDoesNotExist()
    {
        var store = new PostStore();

        var updated = store.ToggleLike(Guid.NewGuid());

        Assert.Null(updated);
    }
}
