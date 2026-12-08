# Custom Elements

Elemento makes it easy to create custom elements. In Elemento, custom elements are composites of HTML elements and/or other
custom elements. They're ordinary classes that can hold state or register event handlers. The only requirement is to
implement `IsElement<E extends Element>` and return a root element:

```java
import static org.jboss.elemento.Elements.*;
import static org.jboss.elemento.InputType.checkbox;
import static org.jboss.elemento.InputType.text;

class TodoItemElement implements IsElement<HTMLElement> {

    private final HTMLElement root;
    private final HTMLInputElement toggle;
    private final HTMLElement label;
    private final HTMLButtonElement destroy;
    private final HTMLInputElement edit;

    TodoItemElement(TodoItem item) {
        this.root = li().data("item", item.id)
                .add(div().css("view")
                        .add(toggle = input(checkbox).css("toggle")
                                .checked(item.completed)
                                .element())
                        .add(label = label().text(item.text).element())
                        .add(destroy = button().css("destroy").element()))
                .add(edit = input(text).css("edit").element())
                .element();
        this.root.classList.toggle("completed", item.completed);
    }

    @Override
    public HTMLElement element() {
        return root;
    }

    // event handlers omitted
}
```

The builder API supports `IsElement<E>`, which makes it easy to use custom elements when building the element hierarchy:

```java
import static java.util.stream.Collectors.toList;
import static org.jboss.elemento.Elements.ul;

TodoItemRepository repository = ...;
List<TodoItemElement> itemElements = repository.items().stream()
        .map(TodoItemElement::new)
        .collect(toList());

ul().addAll(itemElements).element();
```
